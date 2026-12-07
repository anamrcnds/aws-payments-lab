import { describe, expect, it } from 'vitest';
import {
  validatePaymentRequest,
//   isSuspectedFraud,
//   canTransition,
//   newPayment,
//   isExpired,
} from '../../src/domain/payment.js';

describe('validatePaymentRequest', () => {
  it('rejeita valor zero', () => {
    expect(() => validatePaymentRequest({
      merchantId: '123',
      amountCents: 0,
    })).toThrow('Informe um valor maior que zero!');
  });
  it.todo('rejeita valor negativo');
  it.todo('rejeita merchantId vazio');
  it.todo('aceita pedido válido');
});

describe('isSuspectedFraud', () => {
  it.todo('valor acima do limite é suspeito');
  it.todo('valor no limite não é suspeito');
});

describe('canTransition', () => {
  it.todo('AWAITING_PAYMENT vai para cada status final');
  it.todo('status final não transita');
  it.todo('status desconhecido retorna false');
});

describe('newPayment', () => {
  it.todo('pedido suspeito nasce como DECLINED');
  it.todo('pedido normal nasce como AWAITING_PAYMENT');
  it.todo('expiresAt é agora + 15 minutos');
});

describe('isExpired', () => {
  it.todo('antes de expiresAt não está expirado');
  it.todo('depois de expiresAt está expirado');
});