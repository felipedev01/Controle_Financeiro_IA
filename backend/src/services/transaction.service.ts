import { prisma } from '../config/database.js';
import type { CreateTransactionInput, Transaction, ListTransactionsInput } from '../types/index.js';

/**
 * Criar nova transação (gasto)
 */
export async function createTransaction(
  userId: string,
  input: CreateTransactionInput
): Promise<Transaction> {
  const { amount, description, date } = input;

  // Validações básicas
  if (amount <= 0) {
    throw new Error('Amount must be greater than 0');
  }

  if (!description || description.trim().length === 0) {
    throw new Error('Description is required');
  }

  // Criar transação
  const transaction = await prisma.transaction.create({
    data: {
      userId,
      amount,
      description: description.trim(),
      date: new Date(date),
    },
  });

  return transaction;
}

/**
 * Listar transações do usuário
 */
export async function listTransactions(
  userId: string,
  input?: ListTransactionsInput
): Promise<Transaction[]> {
  const where: any = { userId };

  // Filtro por período (opcional)
  if (input?.startDate || input?.endDate) {
    where.date = {};

    if (input.startDate) {
      where.date.gte = new Date(input.startDate);
    }

    if (input.endDate) {
      where.date.lte = new Date(input.endDate);
    }
  }

  const transactions = await prisma.transaction.findMany({
    where,
    orderBy: {
      date: 'desc',
    },
  });

  return transactions;
}

/**
 * Calcular total de gastos
 */
export async function calculateTotal(userId: string, input?: ListTransactionsInput): Promise<number> {
  const transactions = await listTransactions(userId, input);
  return transactions.reduce((sum, t) => sum + t.amount, 0);
}

/**
 * Buscar transação por ID
 */
export async function findTransactionById(
  transactionId: string,
  userId: string
): Promise<Transaction | null> {
  return prisma.transaction.findFirst({
    where: {
      id: transactionId,
      userId, // Garantir isolamento por usuário
    },
  });
}

