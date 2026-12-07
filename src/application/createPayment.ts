import type { PaymentRequest } from "../domain/payment.js";
import type { CreateResult, Dependencies } from "./types.js";

export async function createPayment(input: { request: PaymentRequest; idempotencyKey: string }, deps: Dependencies): Promise<CreateResult> {
    return {
        type: 'CREATED',
        payment: {
            id: deps.generateId(),
            merchantId: input.request.merchantId,
            amountCents: input.request.amountCents,
            status: 'AWAITING_PAYMENT',
            idempotencyKey: input.idempotencyKey,
            createdAt: deps.clock.now().toISOString(),
            expiresAt: deps.clock.now().toISOString(),
        }
    }
};