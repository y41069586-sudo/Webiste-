import { describe, expect, it } from 'vitest';
import { DEFAULT_CONFIG } from '../src/config/settings';
import { demoOfferSectionHtml, demoOptions, demoToolbarText } from '../src/demos/offer-options';
import { letterTruthBlocklist } from '../src/letters/compose';
import { STANDARD4_CALM_PERSONAL, standard4Steps } from '../src/letters/standard4';

/** Betreiber 30.11.2026: Preise nur im persönlichen Angebot – Demo, Leiste und Brief ohne Beträge. */
describe('Preise ausgeblendet (offers.hidePrices)', () => {
  const cfg = structuredClone(DEFAULT_CONFIG);
  cfg.offers.activeVersion = 'v4';
  cfg.offers.hidePrices = true;
  cfg.sender.phone = '+49 1521 9682134';
  cfg.sender.email = 'support@example.com';
  const amount = /\d[\d.,]*\s?€/;

  it('Leiste und Bauoptionen der Demo nennen keinen Betrag', () => {
    expect(demoToolbarText(cfg)).not.toMatch(amount);
    const o = demoOptions('abcdefghijklmnopqrstuv', cfg);
    expect(o.priceHint).toBeUndefined();
    expect(o.toolbarNote).toBe(demoToolbarText(cfg));
  });

  it('Kontaktabschnitt statt Tarifkarten: ohne Betrag, mit Telefon und E-Mail', () => {
    const html = demoOfferSectionHtml('abcdefghijklmnopqrstuv', cfg).replace(/ /g, ' ');
    expect(html).toContain('<section id="uebernehmen"');
    expect(html).toContain('id="uebernehmen-titel"');
    expect(html).not.toMatch(amount);
    expect(html).toContain('href="tel:+4915219682134"');
    expect(html).toContain('mailto:support@example.com');
  });

  it('ohne hinterlegte Nummer kein Telefonknopf', () => {
    const c = structuredClone(cfg);
    c.sender.phone = DEFAULT_CONFIG.sender.phone;
    expect(demoOfferSectionHtml('abcdefghijklmnopqrstuv', c)).not.toContain('tel:');
  });

  it('Brief: dritter Schritt und Beruhigungssatz ohne Betrag, Wahrheits-Check sperrt jeden Betrag', () => {
    for (const s of standard4Steps(true)) expect(s.text).not.toMatch(amount);
    expect(STANDARD4_CALM_PERSONAL).not.toMatch(amount);
    const block = letterTruthBlocklist(cfg).map((p) => new RegExp(p, 'i'));
    expect(block.some((r) => r.test('Festpreis 597 € einmalig'))).toBe(true);
  });

  it('mit sichtbaren Preisen bleibt alles wie bisher', () => {
    const c = structuredClone(cfg);
    c.offers.hidePrices = false;
    expect(demoToolbarText(c)).toMatch(amount);
    expect(standard4Steps(false)[2]!.text).toMatch(amount);
  });
});
