# aws-payments-lab

Projeto de estudos para praticar serviços da AWS e entender conceitos de sistemas distribuídos na prática.

O cenário é um mini sistema de pagamentos no estilo Pix: o lojista cria uma cobrança, o banco confirma por webhook e o pagamento é finalizado. A regra de negócio é simples de propósito; o foco está na arquitetura, na infraestrutura e nos testes.

## O que estou praticando

- API em container com ECS Fargate atrás de um Application Load Balancer
- Webhook serverless com API Gateway e Lambda
- DynamoDB com idempotência (transações e updates condicionais)
- Arquitetura hexagonal em TypeScript
- Testes unitários, de integração, ponta a ponta e de carga (k6)
- CI/CD com GitHub Actions

> 🚧 Em construção.

## Licença

[MIT](LICENSE)