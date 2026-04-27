import { NextRequest, NextResponse } from 'next/server';
import { PaymentAttemptService } from '@/lib/services/payment-attempt-service';
import { DEV_AUTH_BYPASS, MOCK_DEV_LOCATION_ID, MOCK_DEV_ORG_ID } from '@/lib/dev-auth';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (DEV_AUTH_BYPASS && id.startsWith('dev_table_session_')) {
      return NextResponse.json({
        tableSessionId: id,
        organizationId: MOCK_DEV_ORG_ID,
        locationId: MOCK_DEV_LOCATION_ID,
        currency: 'GBP',
        subtotalAmount: 950,
        serviceChargeAmount: 0,
        paidAmount: 0,
        remainingAmount: 950,
        serviceChargeLabel: 'Service charge',
        tipsEnabled: true,
        tipOptions: [0, 5, 10, 12.5, 15],
        roundUpEnabled: true,
      });
    }

    const bill = await PaymentAttemptService.getBill(id);
    if (!bill) {
      return NextResponse.json({ error: 'Table session not found' }, { status: 404 });
    }

    return NextResponse.json(bill);
  } catch (error) {
    console.error('Error fetching table session bill:', error);
    return NextResponse.json({ error: 'Failed to fetch bill' }, { status: 500 });
  }
}
