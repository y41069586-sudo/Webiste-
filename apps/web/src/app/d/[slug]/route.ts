import { createHash } from 'node:crypto';
import {
  findPublicDemo,
  formatDateDe,
  getConfig,
  DEFAULT_CONFIG,
  publicOperatorSettings,
  recordEvent,
  getDb,
  esc,
  demoOfferSectionHtml,
  demoPriceHint,
  demoToolbarText,
  PERSONAL_PRICE_SENTENCE,
  pricesHidden,
  applyMobileHeroLayer,
  v4TierLabel,
  demoCdnHeaders,
  polishDemoForMobile,
  offloadLazyDemoImages,
} from '@wbm/core';
import { cachedDemoHtml } from '@/lib/demo-html';
import { requestMetaFrom } from '@/lib/request';
import { simplePage } from '@/lib/public-page';
import { welcomeDialog } from '@/lib/welcome-dialog';
import { emailCaptureSection } from '@/lib/email-capture';
import { FALLBACK_HEADERS, fallbackSnapshot, withTimeout } from '@/lib/demo-fallback';

export const dynamic = 'force-dynamic';

const EXPIRES_PLACEHOLDER = '__WBM_EXPIRES_LABEL__';
const WAKE_PIXEL =
  '<img src="/wach" alt="" width="1" height="1" aria-hidden="true" loading="eager" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">';

/**
 * Messung ohne Cookies (B6.1): Verweildauer, Scrolltiefe und angeklickte Abschnitte per sendBeacon an
 * /d/{slug}/beacon – keine Speicherung im Browser, keine Kennungen. Erlaubt per CSP-Hash, sonst kein Skript.
 */
const BEACON_SCRIPT =
  '(function(){var s=Date.now(),m=0,c={},d=false;function p(){var h=document.documentElement,v=(window.scrollY+window.innerHeight)/Math.max(1,h.scrollHeight);if(v>m)m=v}' +
  "window.addEventListener('scroll',p,{passive:true});p();" +
  "document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href^=\"#\"]');if(a){var id=a.getAttribute('href').slice(1);if(/^[a-z0-9-]{1,40}$/.test(id))c[id]=1}});" +
  "function send(){if(d||!navigator.sendBeacon)return;d=true;navigator.sendBeacon(location.pathname.replace(/\\/$/,'')+'/beacon',JSON.stringify({t:Math.round((Date.now()-s)/1000),s:Math.round(m*100),c:Object.keys(c)}))}" +
  "window.addEventListener('pagehide',send);document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')send()})})();";
const BEACON_HASH = createHash('sha256').update(BEACON_SCRIPT).digest('base64');

const DEMO_HEADERS = {
  'content-type': 'text/html; charset=utf-8',
  'cache-control': 'private, no-store',
  'x-robots-tag': 'noindex, nofollow, noarchive',
  'referrer-policy': 'no-referrer',
  'content-security-policy': `default-src 'none'; style-src 'unsafe-inline'; img-src data: 'self'; font-src data:; script-src 'sha256-${BEACON_HASH}'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'`,
};

/**
 * Preissektion beim Ausliefern auf die aktuellen Tarife bringen (z. B. „Komplett“ statt Care+), auch für vor der
 * Umstellung gebaute Demos. Inhalte des Betriebs bleiben unberührt; das Foto im Vertrauensblock wird übernommen.
 */
/**
 * Kurzes Angebot gleich nach den Leistungen (20.11.2026, Analyse Brief/Demo/Funnel): der volle Kaufblock steht ganz unten
 * auf einer sehr langen Handy-Seite. Hier steht schon früh: Festpreis, „online erst nach Ihrer Freigabe“ und der Knopf.
 * Nur in Demos mit Leistungsbereich; sonst bleibt alles wie gehabt.
 */
function offerStrip(page: string, slug: string, v4: boolean, hidePrices = false): string {
  if (!v4 || page.includes('id="angebot-kurz"')) return page;
  const offerText = hidePrices ? PERSONAL_PRICE_SENTENCE : `${demoPriceHint()}. Online geht sie erst nach Ihrer Freigabe.`;
  const start = page.indexOf('data-ad-section="services"');
  if (start < 0) return page;
  const end = page.indexOf('</section>', start);
  if (end < 0) return page;
  const at = end + '</section>'.length;
  const strip = `<aside id="angebot-kurz" aria-label="Website übernehmen" style="margin:0;padding:20px 16px;background:#f3f4f6;border-top:1px solid #dce2ed;border-bottom:1px solid #dce2ed;color:#111827;font:16px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif"><div style="max-width:56rem;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px"><p style="margin:0;flex:1 1 18rem;font-size:15px"><strong style="display:block;font-size:17px">Gefällt Ihnen Ihre Website?</strong>${esc(offerText)} <span style="color:#4b5563;font-size:13px">Entwurf von SeitenWerk – nicht Teil der Website.</span></p><a href="/d/${slug}/uebernehmen" style="display:inline-flex;min-height:48px;align-items:center;gap:.5rem;padding:.75rem 1.5rem;border-radius:999px;background:linear-gradient(180deg,#2f62f0,#1f4fd8);color:#fff;font-weight:600;text-decoration:none">Website übernehmen <span aria-hidden="true">→</span></a></div></aside>`;
  return page.slice(0, at) + strip + page.slice(at);
}

const PLACEHOLDER_CSS =
  '<style>#sw-ai-design [data-ad-placeholder="team"],#sw-ai-design [data-ad-placeholder="references"]{display:none!important}</style>';

function refreshOfferSection(page: string, slug: string, cfg: Awaited<ReturnType<typeof getConfig>>): string {
  const start = page.indexOf('<section id="uebernehmen"');
  if (start < 0) return page;
  const end = page.indexOf('</section>', start);
  if (end < 0) return page;
  const old = page.slice(start, end + '</section>'.length);
  const photo = /<img src="(data:image\/[a-z+]+;base64,[^"]+)"[^>]*class="h-24 w-24/.exec(old)?.[1] ?? null;
  const fresh = demoOfferSectionHtml(slug, cfg, photo);
  return fresh ? page.slice(0, start) + fresh + page.slice(end + '</section>'.length) : page;
}

/** Notbetrieb: Datenbank oder Speicher nicht erreichbar → gespeicherte Kopie (nur Demos der versendeten Briefe). */
export async function GET(req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  try {
    const res = await withTimeout(serveDemo(req, slug), 9000);
    if (res.status !== 503) return res;
  } catch {
    // weiter mit der Kopie
  }
  const copy = await fallbackSnapshot(req, slug);
  if (copy) return new Response(copy, { status: 200, headers: FALLBACK_HEADERS });
  return simplePage(
    'Nicht verfügbar',
    '<p>Der Entwurf ist vorübergehend nicht verfügbar. Bitte versuchen Sie es später erneut.</p>',
    503,
  );
}

/** Demo-Auslieferung: nur veröffentlichte, nicht abgelaufene Entwürfe; sonst 410. */
async function serveDemo(req: Request, slug: string): Promise<Response> {
  const found = await findPublicDemo(slug);
  if (found.state === 'not_found') return simplePage('Seite nicht gefunden', '<p>Dieser Link ist ungültig.</p>', 404);
  if (found.state === 'gone') {
    const cfg = publicOperatorSettings(await getConfig(), DEFAULT_CONFIG.sender);
    return simplePage(
      'Dieser Entwurf ist nicht mehr verfügbar',
      `<p>Der Website-Entwurf ist abgelaufen oder wurde gelöscht.</p><p>Sie möchten ihn trotzdem sehen oder eine Website für Ihren Betrieb? Schreiben Sie einfach an <a href="mailto:${esc(cfg.sender.email)}">${esc(cfg.sender.email)}</a> – ich stelle den Entwurf gern kostenlos und unverbindlich wieder bereit.</p>`,
      410,
    );
  }
  // Tempo (14.11.2026): Speicher, Einstellungen und Aufruf-Zählung gleichzeitig statt nacheinander
  const [html, fullCfg] = await Promise.all([
    cachedDemoHtml(found.demo.htmlStorageKey ?? '', found.demo.updatedAt),
    getConfig(),
    recordEvent(getDb(), {
      leadId: found.lead.id,
      type: 'demo_view',
      req: requestMetaFrom(req.headers),
      dedupeDaily: true,
    }).catch(() => false),
  ]);
  if (!html) return simplePage('Nicht verfügbar', '<p>Der Entwurf ist vorübergehend nicht verfügbar.</p>', 503);
  const cfg = publicOperatorSettings(fullCfg, DEFAULT_CONFIG.sender);
  const label = found.demo.expiresAt ? `am ${formatDateDe(found.demo.expiresAt)}` : 'nach Ablauf der Frist';
  const query = new URL(req.url).searchParams;
  const selected = query.get('plan');
  const cancelled = query.get('abgebrochen') === '1' && (selected === 'basis' || selected === 'care_plus');
  const notice = cancelled
    ? `<p role="status" style="margin:1rem 0;padding:1rem;border:1px solid #94a3b8;border-radius:.75rem;background:white;color:#0f172a">Bezahlvorgang verlassen. Zuletzt gewählter Tarif: <strong>${v4TierLabel(selected)}</strong>. Sie können das Angebot hier noch einmal prüfen. Falls Sie bereits bezahlt haben, warten Sie bitte auf die Bestätigung.</p>`
    : '';
  // Handy-Einstieg mit Bild auch für vor dem 07.11.2026 gebaute Demos (idempotent)
  const page = offerStrip(
    refreshOfferSection(polishDemoForMobile(applyMobileHeroLayer(html.toString('utf8'))), slug, fullCfg),
    slug,
    fullCfg.offers.activeVersion === 'v4',
    pricesHidden(fullCfg),
  )
    // Kontakt nur per E-Mail (Betreiber, 06.11.2026): WhatsApp-Knöpfe aus bereits gebauten Demos entfernen
    .replace(/<a [^>]*href="[^"]*\/whatsapp"[^>]*>[^<]*WhatsApp[^<]*<\/a>/g, '')
    // Upgrade only our purchase toolbar in already stored demos; business content stays untouched.
    .replace(
      /<a href="#uebernehmen" class="sw-demo-buy">[^<]*<\/a>/,
      `<a href="/d/${slug}/uebernehmen" class="sw-demo-buy">Website übernehmen</a>`,
    )
    // 19.11.2026: keine Preise mehr auf der Demo – der Knopf „Preise und Leistungen“ entfällt auch in gebauten Demos
    .replaceAll('<a href="#uebernehmen" class="sw-demo-ask">Preise und Leistungen</a>', '')
    // 20.11.2026: Festpreis in der Leiste (auch in gebauten Demos); versteckt zudem die zwei überzähligen Platzhalter-Kästen
    .replace('In Ruhe ansehen, direkt übernehmen.', 'Erst einrichten, dann kostenpflichtig bestellen.')
    .replace(
      'Erst einrichten, dann kostenpflichtig bestellen.',
      fullCfg.offers.activeVersion === 'v4' ? demoToolbarText(fullCfg) : 'Erst einrichten, dann kostenpflichtig bestellen.',
    )
    // 30.11.2026: Preise nur im persönlichen Angebot – auch den beim Bauen gespeicherten Festpreis der Leiste ersetzen
    .replace(esc(demoToolbarText()), pricesHidden(fullCfg) ? esc(demoToolbarText(fullCfg)) : esc(demoToolbarText()))
    .replace('</head>', `${PLACEHOLDER_CSS}</head>`)
    .replace('Nach der Einmalzahlung ergänzen Sie Ihre Angaben.', 'Ihre vor der Zahlung gespeicherten Angaben werden übernommen.')
    .replaceAll(EXPIRES_PLACEHOLDER, label)
    .replace('<h2 id="uebernehmen-titel"', `${notice}<h2 id="uebernehmen-titel"`)
    // E-Mail-Eintragung mit Häkchen vor den Preisen (11.11.2026), auch für bereits gebaute Demos
    .replace('<section id="uebernehmen"', `${emailCaptureSection(slug, label)}<section id="uebernehmen"`)
    .replace(/<body([^>]*)>/, (m) =>
      query.get('start') === '1'
        ? `${m}${welcomeDialog(found.lead.businessName, slug, found.demo.expiresAt ? formatDateDe(found.demo.expiresAt) : 'auf Weiteres', fullCfg.offers.komplettEnabled === true)}`
        : m,
    )
    .replace('</body>', cfg.metrics.engagementBeacon ? `<script>${BEACON_SCRIPT}</script></body>` : '</body>')
    // Tempo (17.11.2026): Die Demo kommt aus dem Netlify-Zwischenspeicher, die Serverfunktion schläft dabei weiter.
    // Ein unsichtbares Bild weckt sie, solange der Betrieb liest – „Übernehmen“ antwortet dann ohne Kaltstart.
    // Gleiche Adresse, keine Kennung, nichts wird gespeichert (/wach antwortet ohne Datenbank sofort mit 204).
    .replace('</body>', `${WAKE_PIXEL}</body>`);
  // Netlify-Zwischenspeicher (17.11.2026): Scans öffnen die Demo sofort statt nach dem Kaltstart der Funktion.
  // Varianten nur nach start/plan/abgebrochen; Browser speichern weiterhin nicht.
  const cdn = demoCdnHeaders(slug, found.demo.expiresAt, { vary: 'query=start|plan|abgebrochen' });
  // Tempo (19.11.2026): nachgelagerte Bilder als eigene Dateien statt im HTML; die Notfall-Kopie bleibt vollständig
  const snapshot = /seitenwerk-notfall-snapshot-bot/.test(req.headers.get('user-agent') ?? '');
  const out = snapshot ? page : offloadLazyDemoImages(page, (id) => `/d/${slug}/bild/${id}`).html;
  return new Response(out, { status: 200, headers: { ...DEMO_HEADERS, ...cdn } });
}
