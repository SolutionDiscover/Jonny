export const TIP_PERCENT_OPTIONS = [0, 5, 10, 12.5, 15] as const;

export interface TipCalculationInput {
  subtotalAmount: number;
  serviceChargeAmount?: number;
  tipPercentage?: number | null;
  customTipAmount?: number | null;
  roundUp?: boolean;
  tipsEnabled?: boolean;
  roundUpEnabled?: boolean;
}

export class TipCalculationService {
  static calculate(input: TipCalculationInput) {
    const subtotalAmount = safeMoney(input.subtotalAmount);
    const serviceChargeAmount = safeMoney(input.serviceChargeAmount ?? 0);

    if (input.tipsEnabled === false) {
      return {
        tipAmount: 0,
        source: 'disabled' as const,
      };
    }

    if (input.customTipAmount !== null && input.customTipAmount !== undefined) {
      return {
        tipAmount: clampTip(input.customTipAmount, subtotalAmount),
        source: 'custom' as const,
      };
    }

    if (input.roundUp && input.roundUpEnabled !== false) {
      const roundedTotal = Math.ceil((subtotalAmount + serviceChargeAmount) / 100) * 100;
      return {
        tipAmount: clampTip(roundedTotal - subtotalAmount - serviceChargeAmount, subtotalAmount),
        source: 'round_up' as const,
      };
    }

    const percentage = input.tipPercentage ?? 0;
    if (!isAllowedTipPercentage(percentage)) {
      throw new Error('Unsupported tip percentage');
    }

    return {
      tipAmount: Math.round(subtotalAmount * (percentage / 100)),
      source: 'percentage' as const,
    };
  }
}

export function isAllowedTipPercentage(value: number) {
  return TIP_PERCENT_OPTIONS.some((option) => option === value);
}

function safeMoney(value: number) {
  if (!Number.isInteger(value) || value < 0) {
    throw new Error('Money amount must be a non-negative integer');
  }
  return value;
}

function clampTip(value: number, subtotalAmount: number) {
  const amount = safeMoney(value);
  const maxTip = Math.max(5000, Math.round(subtotalAmount * 0.5));
  if (amount > maxTip) {
    throw new Error('Tip amount is too high');
  }
  return amount;
}
