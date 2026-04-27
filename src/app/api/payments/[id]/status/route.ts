import { NextRequest, NextResponse } from 'next/server';
import { PaymentAttemptService } from '@/lib/services/payment-attempt-service';
import { DEV_AUTH_BYPASS } from '@/lib/dev-auth';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (DEV_AUTH_BYPASS && id.startsWith('dev_payment_attempt_')) {
      return NextResponse.json({
        id,
        status: 'requires_payment_method',
        totalAmount: 950,
        tipAmount: 0,
        currency: 'GBP',
        failureReason: null,
      });
    }

    const status = await PaymentAttemptService.getStatus(id);
    if (!status) {
      return NextResponse.json({ error: 'Payment attempt not found' }, { status: 404 });
    }

    return NextResponse.json(status);
  } catch (error) {
    console.error('Error fetching payment status:', error);
    return NextResponse.json({ error: 'Failed to fetch payment status' }, { status: 500 });
  }
}
