import type { Dependencies, GetResult } from "./types.js";

export async function getPayment(input: { id: string }, deps: Dependencies): Promise<GetResult>{
    return {
        type: 'FOUND',
        payment: {
            id: input.id,
            merchantId: '123',
            amountCents: 100,
            status: 'AWAITING_PAYMENT',
            idempotencyKey: '123',
            createdAt: deps.clock.now().toISOString(),
            expiresAt: deps.clock.now().toISOString(),
        }
    }
}