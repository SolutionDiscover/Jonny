import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireManagerOrOwner, requireOrganization } from '@/lib/auth';
import { locations, restaurantThemeSettings } from '@/drizzle/schema';
import { eq, and } from 'drizzle-orm';
import {
  DEV_AUTH_BYPASS,
  getMockDevThemeRecord,
  mockDevLocation,
  mockDevOrganization,
  publishMockDevTheme,
  saveMockDevDraftTheme,
} from '@/lib/dev-auth';
import { DEFAULT_THEME_SETTINGS, sanitizeThemeSettings } from '@/lib/theme';

async function getScopedLocation(organizationId: string, locationId?: string | null) {
  if (DEV_AUTH_BYPASS) {
    return mockDevLocation;
  }

  const conditions = locationId
    ? and(eq(locations.organizationId, organizationId), eq(locations.id, locationId))
    : eq(locations.organizationId, organizationId);

  const [location] = await db
    .select()
    .from(locations)
    .where(conditions)
    .limit(1);

  return location ?? null;
}

export async function GET(request: NextRequest) {
  try {
    const org = DEV_AUTH_BYPASS ? mockDevOrganization : await requireOrganization();
    const { searchParams } = new URL(request.url);
    const location = await getScopedLocation(org.id, searchParams.get('locationId'));

    if (!location) {
      return NextResponse.json({ error: 'No location found' }, { status: 404 });
    }

    if (DEV_AUTH_BYPASS) {
      const record = getMockDevThemeRecord();
      return NextResponse.json({
        locationId: location.id,
        draftSettings: sanitizeThemeSettings(record.draftSettings),
        publishedSettings: sanitizeThemeSettings(record.publishedSettings),
        publishedAt: record.publishedAt,
      });
    }

    const [theme] = await db
      .select()
      .from(restaurantThemeSettings)
      .where(
        and(
          eq(restaurantThemeSettings.organizationId, org.id),
          eq(restaurantThemeSettings.locationId, location.id)
        )
      )
      .limit(1);

    return NextResponse.json({
      locationId: location.id,
      draftSettings: theme?.draftSettings ?? DEFAULT_THEME_SETTINGS,
      publishedSettings: theme?.publishedSettings ?? null,
      publishedAt: theme?.publishedAt ?? null,
    });
  } catch (error) {
    console.error('Error fetching design theme:', error);
    return NextResponse.json({ error: 'Failed to fetch design theme' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    await requireManagerOrOwner();
    const org = DEV_AUTH_BYPASS ? mockDevOrganization : await requireOrganization();
    const body = await request.json();
    const location = await getScopedLocation(org.id, body.locationId);

    if (!location) {
      return NextResponse.json({ error: 'No location found' }, { status: 404 });
    }

    const draftSettings = sanitizeThemeSettings(body.draftSettings);

    if (DEV_AUTH_BYPASS) {
      const record = saveMockDevDraftTheme(draftSettings);
      return NextResponse.json({
        locationId: location.id,
        draftSettings: sanitizeThemeSettings(record.draftSettings),
        publishedSettings: sanitizeThemeSettings(record.publishedSettings),
        publishedAt: record.publishedAt,
        saved: true,
      });
    }

    const [existing] = await db
      .select()
      .from(restaurantThemeSettings)
      .where(
        and(
          eq(restaurantThemeSettings.organizationId, org.id),
          eq(restaurantThemeSettings.locationId, location.id)
        )
      )
      .limit(1);

    const now = new Date();
    const [theme] = existing
      ? await db
          .update(restaurantThemeSettings)
          .set({ draftSettings, updatedAt: now })
          .where(eq(restaurantThemeSettings.id, existing.id))
          .returning()
      : await db
          .insert(restaurantThemeSettings)
          .values({
            organizationId: org.id,
            locationId: location.id,
            draftSettings,
            updatedAt: now,
          })
          .returning();

    return NextResponse.json({
      locationId: location.id,
      draftSettings: theme.draftSettings,
      publishedSettings: theme.publishedSettings,
      publishedAt: theme.publishedAt,
      saved: true,
    });
  } catch (error) {
    console.error('Error saving design theme:', error);
    return NextResponse.json({ error: 'Failed to save design theme' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireManagerOrOwner();
    const org = DEV_AUTH_BYPASS ? mockDevOrganization : await requireOrganization();
    const body = await request.json();
    const location = await getScopedLocation(org.id, body.locationId);

    if (!location) {
      return NextResponse.json({ error: 'No location found' }, { status: 404 });
    }

    const draftSettings = sanitizeThemeSettings(body.draftSettings);
    const now = new Date();

    if (DEV_AUTH_BYPASS) {
      const record = publishMockDevTheme(draftSettings);
      return NextResponse.json({
        locationId: location.id,
        draftSettings: sanitizeThemeSettings(record.draftSettings),
        publishedSettings: sanitizeThemeSettings(record.publishedSettings),
        publishedAt: record.publishedAt,
        published: true,
      });
    }

    const [existing] = await db
      .select()
      .from(restaurantThemeSettings)
      .where(
        and(
          eq(restaurantThemeSettings.organizationId, org.id),
          eq(restaurantThemeSettings.locationId, location.id)
        )
      )
      .limit(1);

    const [theme] = existing
      ? await db
          .update(restaurantThemeSettings)
          .set({
            draftSettings,
            publishedSettings: draftSettings,
            publishedAt: now,
            updatedAt: now,
          })
          .where(eq(restaurantThemeSettings.id, existing.id))
          .returning()
      : await db
          .insert(restaurantThemeSettings)
          .values({
            organizationId: org.id,
            locationId: location.id,
            draftSettings,
            publishedSettings: draftSettings,
            publishedAt: now,
            updatedAt: now,
          })
          .returning();

    return NextResponse.json({
      locationId: location.id,
      draftSettings: theme.draftSettings,
      publishedSettings: theme.publishedSettings,
      publishedAt: theme.publishedAt,
      published: true,
    });
  } catch (error) {
    console.error('Error publishing design theme:', error);
    return NextResponse.json({ error: 'Failed to publish design theme' }, { status: 500 });
  }
}
