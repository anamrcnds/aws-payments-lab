export type PaymentStatus = 'AWAITING_PAYMENT' | 'CONFIRMED' | 'EXPIRED' | 'DECLINED';
export interface PaymentRequest { merchantId: string; amountCents: number }
export interface Payment { 
    id: string; 
    merchantId: string; 
    amountCents: number; 
    status: PaymentStatus; 
    idempotencyKey: string; 
    createdAt: string; 
    expiresAt: string; 
}

export function validatePaymentRequest(request: PaymentRequest): void {
    const amountCents = request.amountCents;
    const merchantId = request.merchantId;

    if(amountCents <= 0) {
        throw new Error('Informe um valor maior que zero!');
    }

    if(merchantId.trim() === '') {
        throw new Error('Informe um merchantId válido!');
    }
}