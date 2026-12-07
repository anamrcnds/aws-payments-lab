import type { Payment, PaymentStatus } from "../domain/payment.js";

export type SaveResult = | { created: true } | { created: false; existingPaymentId: string; existingRequestHash: string };
export type UpdateResult = | { updated: true; payment: Payment } | { updated: false; reason: 'NOT_FOUND' | 'STATUS_MISMATCH'; currentStatus?: PaymentStatus };
export interface PaymentRepository { 
    saveNew(payment: Payment, idem: { idempotencyKey: string; requestHash: string }): Promise<SaveResult>;
    findById(id: string): Promise<Payment | null>; 
    updateStatus(id: string, change: { from: PaymentStatus; to: PaymentStatus; fields?: Partial<Payment> }): Promise<UpdateResult>;
}