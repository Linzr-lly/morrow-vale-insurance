/**
 * 报价摘要提交 API。
 * 静态站无后端、无登录态；提交是用户显式动作，默认不发任何数据。
 * 后端地址可配置：VITE_API_BASE（默认 http://127.0.0.1:8001/api/v1）。
 */
import type { Lang } from './i18n';

export const API_BASE = (import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8001/api/v1').replace(/\/$/, '');

export interface QuoteSubmitPayload {
  coverage_type: 'home' | 'auto' | 'life';
  zip_code: string;
  language: Lang;
  answers: Record<string, string>;
  summary_text: string;
}

export interface QuoteSubmitResult {
  reference: string;
  coverage_type: string;
  created_at: string;
  message: string;
}

export class SubmitError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = 'SubmitError';
  }
}

function errorMessage(body: unknown): string {
  if (body && typeof body === 'object') {
    const r = body as Record<string, unknown>;
    const d = r.detail;
    if (typeof d === 'string') return d;
    if (r.message && typeof r.message === 'string') return r.message;
  }
  return '提交失败，请稍后重试';
}

/** 提交匿名报价摘要。仅发送演示用稳定标识答案与文本摘要，不含任何个人身份信息。 */
export async function submitQuote(payload: QuoteSubmitPayload): Promise<QuoteSubmitResult> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}/quote-submissions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new SubmitError('无法连接后端，请确认服务已启动', 0);
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new SubmitError(errorMessage(body), response.status);
  }
  return body as QuoteSubmitResult;
}
