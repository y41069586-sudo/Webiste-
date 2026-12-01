'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getConfig, getEnv, login, SESSION_COOKIE } from '@wbm/core';
import { clientIpFrom, dailyIpHash } from '@/lib/request';

export interface LoginState {
  error?: string;
}

export async function loginAction(_prev: LoginState, form: FormData): Promise<LoginState> {
  const h = await headers();
  const cfg = await getConfig();
  const res = await login(
    {
      email: String(form.get('email') ?? ''),
      password: String(form.get('password') ?? ''),
      totp: String(form.get('totp') ?? ''),
      clientKey: dailyIpHash(clientIpFrom(h)),
    },
    undefined,
    { totpOnly: cfg.adminAuth.totpOnly, sessionDays: cfg.adminAuth.sessionDays },
  );
  if (!res.ok) {
    return {
      error:
        res.reason === 'rate_limited'
          ? 'Zu viele Versuche. Bitte in 15 Minuten erneut versuchen.'
          : res.reason === 'totp_required'
            ? 'Bitte den 6-stelligen Code aus der Authenticator-App eingeben.'
            : 'Anmeldung fehlgeschlagen.',
    };
  }
  const store = await cookies();
  store.set(SESSION_COOKIE, res.token, {
    httpOnly: true,
    secure: getEnv().APP_URL.startsWith('https://'),
    // Lax statt Strict: Safari (iPad) sendet Strict-Cookies beim Neuladen eines Tabs, der über einen Link aus
    // einer anderen App geöffnet wurde, nicht mit – das wirkte wie ein Rauswurf. POSTs bleiben geschützt
    // (Lax sendet bei fremden POSTs nichts, Server Actions prüfen zusätzlich den Origin).
    sameSite: 'lax',
    path: '/',
    expires: res.expiresAt,
  });
  redirect('/admin');
}
