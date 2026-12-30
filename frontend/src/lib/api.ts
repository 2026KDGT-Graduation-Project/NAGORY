import { supabase } from './supabase';

export class ApiError extends Error {
  constructor(public status: number, message: string, public code?: string) {
    super(message);
  }
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const { data } = await supabase.auth.getSession();
  const headers = new Headers(init.headers);
  headers.set('Content-Type', 'application/json');
  if (data.session) headers.set('Authorization', `Bearer ${data.session.access_token}`);

  const url = `${process.env.EXPO_PUBLIC_API_BASE_URL}/api/v1${path}`;
  let res: Response;
  try {
    res = await fetch(url, { ...init, headers });
  } catch {
    throw new ApiError(0, 'サーバーに接続できません');
  }

  // 401などは本文がないことがあるので、読めなくても落とさない（#5が決まったら合わせる）
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(res.status, body?.message ?? `エラー (${res.status})`, body?.code);
  }
  return body as T;
}