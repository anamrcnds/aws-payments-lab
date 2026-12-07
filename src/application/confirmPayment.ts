import type { ConfirmResult, Dependencies } from "./types.js";

export async function confirmPayment( 
    input: { paymentId: string; paidAmountCents: number; bankEventId: string }, 
    deps: Dependencies
): Promise<ConfirmResult> {
    return {
        type: 'CONFIRMED',
        payment: {
            id: input.paymentId,
            merchantId: '123',
            amountCents: 100,
            status: 'CONFIRMED',
            idempotencyKey: '123',
            createdAt: deps.clock.now().toISOString(),
            expiresAt: deps.clock.now().toISOString(),
        }
    }
}