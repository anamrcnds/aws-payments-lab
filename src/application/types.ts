import type { Payment } from "../domain/payment.js";
import type { PaymentRepository } from "../ports/paymentRepository.js";

export interface Logger { 
    info(msg: string, data?: object): void; 
    error(msg: string, data?: object): void 
}

export interface Dependencies { repository: PaymentRepository; clock: { now(): Date }; generateId(): string; logger: Logger; }

export type CreateResult = | { type: 'CREATED' | 'ALREADY_EXISTS'; payment: Payment } | { type: 'INVALID'; errors: string[] } | { type: 'CONFLICT' };

export type GetResult = | { type: 'FOUND'; payment: Payment } | { type: 'NOT_FOUND' };
export type ConfirmResult = | { type: 'CONFIRMED' | 'ALREADY_CONFIRMED' | 'EXPIRED' | 'FINAL_STATUS' | 'AMOUNT_MISMATCH'; payment: Payment } | { type: 'NOT_FOUND' };