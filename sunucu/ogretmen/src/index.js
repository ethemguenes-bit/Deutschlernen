// Cloudflare Worker girişi: anahtar yalnız burada, env.ANTHROPIC_API_KEY gizli değişkeninde bulunur. Konuşma metni ve kodlar günlüğe yazılmaz.
import Anthropic from '@anthropic-ai/sdk';
import { DurableObject } from 'cloudflare:workers';
import { isle, ModelHatasi } from './cekirdek.js';
import * as S from './sayac.js';

export class Sayac extends DurableObject {
  ayir(o) { return S.ayir(this.ctx.storage, o); }
  kapat(o) { return S.kapat(this.ctx.storage, o); }
  kalan(o) { return S.kalan(this.ctx.storage, o); }
}
const cagirici = env => async (p, ayar) => {
  // maxRetries 0: her çağrının ücreti önceden ayrılır; SDK'nın kendi yeniden denemesi bütçeye görünmezdi
  const istemci = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, maxRetries: 0, timeout: 60_000, ...(env.ANTHROPIC_BASE_URL ? { baseURL: env.ANTHROPIC_BASE_URL } : {}) });
  try {
    return await istemci.beta.messages.create(ayar.yedek ? { ...p, betas: ['server-side-fallback-2026-07-01'], fallbacks: ayar.yedek } : p);
  } catch (e) {
    if (e instanceof Anthropic.APIConnectionError) throw new ModelHatasi('baglanti', false); // zaman aşımında ücret yazılmış olabilir
    if (e instanceof Anthropic.RateLimitError) throw new ModelHatasi('mesgul', true);
    if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError || e instanceof Anthropic.NotFoundError || e instanceof Anthropic.BadRequestError) { console.error('model ayarı:', e.status, e.type); throw new ModelHatasi('kurulum', true); }
    if (e instanceof Anthropic.APIError) throw new ModelHatasi('mesgul', true);
    throw e;
  }
};
export default {
  async fetch(istek, env) {
    try { return await isle(istek, env, { cagir: cagirici(env), sayac: env.SAYAC.get(env.SAYAC.idFromName('tek')) }); } catch (e) { console.error('beklenmeyen hata:', e && e.name); return new Response('{"hata":"sunucu"}', { status: 500, headers: { 'content-type': 'application/json' } }); }
  },
};
