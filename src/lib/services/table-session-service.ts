import { and, desc, eq, inArray, sql } from 'drizzle-orm';
import { db } from '@/lib/db';
import {
  guestSessions,
  tableSessions,
  tableStatusEvents,
  tableSessionStatusEnum,
} from '@/drizzle/schema';

type TableSessionStatus = (typeof tableSessionStatusEnum.enumValues)[number];

const ACTIVE_TABLE_SESSION_STATUSES: TableSessionStatus[] = [
  'ordering',
  'waiting_payment',
  'partially_paid',
  'needs_staff',
];

const TABLE_SESSIONS_ENABLED = process.env.TABLE_SESSIONS_ENABLED !== 'false';

export interface ResolveTableSessionInput {
  organizationId: string;
  locationId: string;
  tableId?: string | null;
  tableSessionId?: string | null;
}

export interface TableSessionResult {
  id: string;
  organizationId: string;
  locationId: string;
  tableId: string | null;
  status: TableSessionStatus;
}

export class TableSessionService {
  static async resolveForOrdering(input: ResolveTableSessionInput): Promise<TableSessionResult | null> {
    if (!TABLE_SESSIONS_ENABLED || !input.tableId) return null;

    if (input.tableSessionId) {
      const existing = await this.findUsableSession(input);
      if (existing) return existing;
    }

    return this.getOrCreateActiveSession(input);
  }

  static async touchOrCreateGuestSession(tableSessionId: string, guestSessionId?: string | null) {
    if (guestSessionId) {
      const [existing] = await db
        .update(guestSessions)
        .set({ lastSeenAt: new Date() })
        .where(and(eq(guestSessions.id, guestSessionId), eq(guestSessions.tableSessionId, tableSessionId)))
        .returning({ id: guestSessions.id });

      if (existing) return existing;
    }

    const [guestSession] = await db
      .insert(guestSessions)
      .values({ tableSessionId })
      .returning({ id: guestSessions.id });

    return guestSession;
  }

  static async recordOrderTotal(tableSessionId: string | null | undefined, total: number) {
    if (!TABLE_SESSIONS_ENABLED || !tableSessionId || !Number.isInteger(total) || total <= 0) {
      return;
    }

    await db
      .update(tableSessions)
      .set({
        subtotalAmount: sql`${tableSessions.subtotalAmount} + ${total}`,
        totalAmount: sql`${tableSessions.totalAmount} + ${total}`,
        remainingAmount: sql`${tableSessions.remainingAmount} + ${total}`,
        updatedAt: new Date(),
      })
      .where(eq(tableSessions.id, tableSessionId));
  }

  static async safelyRecordOrderTotal(tableSessionId: string | null | undefined, total: number) {
    try {
      await this.recordOrderTotal(tableSessionId, total);
    } catch (error) {
      console.error('Table session total update failed; order remains valid:', error);
    }
  }

  private static async findUsableSession(input: ResolveTableSessionInput): Promise<TableSessionResult | null> {
    if (!input.tableSessionId || !input.tableId) return null;

    const [session] = await db
      .select({
        id: tableSessions.id,
        organizationId: tableSessions.organizationId,
        locationId: tableSessions.locationId,
        tableId: tableSessions.tableId,
        status: tableSessions.status,
      })
      .from(tableSessions)
      .where(
        and(
          eq(tableSessions.id, input.tableSessionId),
          eq(tableSessions.organizationId, input.organizationId),
          eq(tableSessions.locationId, input.locationId),
          eq(tableSessions.tableId, input.tableId),
          inArray(tableSessions.status, ACTIVE_TABLE_SESSION_STATUSES)
        )
      )
      .limit(1);

    return session ?? null;
  }

  private static async getOrCreateActiveSession(input: ResolveTableSessionInput): Promise<TableSessionResult | null> {
    if (!input.tableId) return null;

    const [existing] = await db
      .select({
        id: tableSessions.id,
        organizationId: tableSessions.organizationId,
        locationId: tableSessions.locationId,
        tableId: tableSessions.tableId,
        status: tableSessions.status,
      })
      .from(tableSessions)
      .where(
        and(
          eq(tableSessions.organizationId, input.organizationId),
          eq(tableSessions.locationId, input.locationId),
          eq(tableSessions.tableId, input.tableId),
          inArray(tableSessions.status, ACTIVE_TABLE_SESSION_STATUSES)
        )
      )
      .orderBy(desc(tableSessions.openedAt))
      .limit(1);

    if (existing) return existing;

    try {
      const [created] = await db
        .insert(tableSessions)
        .values({
          organizationId: input.organizationId,
          locationId: input.locationId,
          tableId: input.tableId,
          status: 'ordering',
        })
        .returning({
          id: tableSessions.id,
          organizationId: tableSessions.organizationId,
          locationId: tableSessions.locationId,
          tableId: tableSessions.tableId,
          status: tableSessions.status,
        });

      await db.insert(tableStatusEvents).values({
        tableSessionId: created.id,
        tableId: input.tableId,
        fromStatus: null,
        toStatus: 'ordering',
        reason: 'created_from_qr_ordering',
      });

      return created;
    } catch (error) {
      if (!isUniqueViolation(error)) throw error;
      return this.findLatestActiveSession(input);
    }
  }

  private static async findLatestActiveSession(input: ResolveTableSessionInput): Promise<TableSessionResult | null> {
    if (!input.tableId) return null;

    const [session] = await db
      .select({
        id: tableSessions.id,
        organizationId: tableSessions.organizationId,
        locationId: tableSessions.locationId,
        tableId: tableSessions.tableId,
        status: tableSessions.status,
      })
      .from(tableSessions)
      .where(
        and(
          eq(tableSessions.organizationId, input.organizationId),
          eq(tableSessions.locationId, input.locationId),
          eq(tableSessions.tableId, input.tableId),
          inArray(tableSessions.status, ACTIVE_TABLE_SESSION_STATUSES)
        )
      )
      .orderBy(desc(tableSessions.openedAt))
      .limit(1);

    return session ?? null;
  }
}

function isUniqueViolation(error: unknown) {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === '23505';
}

export async function resolveTableSessionForOrdering(
  input: ResolveTableSessionInput
): Promise<TableSessionResult | null> {
  try {
    return await TableSessionService.resolveForOrdering(input);
  } catch (error) {
    console.error('Table session resolver failed; continuing without table session:', error);
    return null;
  }
}
