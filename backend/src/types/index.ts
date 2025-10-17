// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// User Types
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  oauthSub: string;
  createdAt: Date;
}

export interface CreateUserInput {
  email: string;
  password: string;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Transaction Types
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  description: string;
  date: Date;
  createdAt: Date;
}

export interface CreateTransactionInput {
  amount: number;
  description: string;
  date: string; // ISO format
}

export interface ListTransactionsInput {
  startDate?: string;
  endDate?: string;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// OAuth Types
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export interface JWTPayload {
  sub: string; // userId
  azp: string; // client_id
  scope: string;
  permissions: string[];
  iat?: number;
  exp?: number;
}

export interface AuthorizationCodeData {
  userId: string;
  codeChallenge: string;
  expiresAt: Date;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token?: string;
  scope: string;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MCP Tool Types
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export interface ToolResponse {
  content: Array<{
    type: string;
    text: string;
    _meta?: {
      contentType?: string;
      url?: string;
    };
  }>;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Request Extension (Express)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      scopes?: string[];
    }
  }
}

