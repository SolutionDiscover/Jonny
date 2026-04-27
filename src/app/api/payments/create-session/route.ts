import { NextRequest, NextResponse } from 'next/server';
import { PaymentAttemptService } from '@/lib/services/payment-attempt-service';
import { DEV_AUTH_BYPASS } from '@/lib/dev-auth';

interface CreatePaymentBody {
  tableSessionId?: unknown;
  guestSessionId?: unknown;
  tipPercentage?: unknown;
  customTipAmount?: unknown;
  roundUp?: unknown;
  idempotencyKey?: unknown;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CreatePaymentBody;
    const tableSessionId = typeof body.tableSessionId === 'string' ? body.tableSessionId : null;

    if (!tableSessionId) {
      return NextResponse.json({ error: 'tableSessionId required' }, { status: 400 });
    }

    if (DEV_AUTH_BYPASS) {
      return NextResponse.json({
        paymentAttemptId: `dev_payment_attempt_${Date.now()}`,
        paymentIntentId: 'pi_dev_bypass',
        clientSecret: 'pi_dev_bypass_secret_dev',
        status: 'requires_payment_method',
      });
    }

    const result = await PaymentAttemptService.createPaymentSession({
      tableSessionId,
      guestSessionId: typeof body.guestSessionId === 'string' ? body.guestSessionId : null,
      tipPercentage: typeof body.tipPercentage === 'number' ? body.tipPercentage : null,
      customTipAmount: typeof body.customTipAmount === 'number' ? body.customTipAmount : null,
      roundUp: body.roundUp === true,
      idempotencyKey: typeof body.idempotencyKey === 'string' ? body.idempotencyKey : null,
    });

    if ('error' in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error creating guest payment session:', error);
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Failed to create payment session' }, { status: 500 });
  }
}
