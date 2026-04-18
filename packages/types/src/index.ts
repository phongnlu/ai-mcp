/**
 * Generic API response wrapper
 */
export type ApiResponse<T> = {
  data: T;
  success: true;
  message?: string;
} | {
  data: null;
  success: false;
  message: string;
  error?: string;
};

/**
 * Paginated API response wrapper
 */
export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  success: true;
};

/**
 * Base User type
 */
export type User = {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  createdAt: string;
  updatedAt: string;
};

/**
 * Session user (returned by NextAuth)
 */
export type SessionUser = {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
};

/**
 * MCP Server entry
 */
export type McpServer = {
  id: string;
  name: string;
  description: string;
  sourceUrl: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
};
