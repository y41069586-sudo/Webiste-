import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildNationalOverpassQuery, OverpassLeadSource } from '../src/providers/lead-source/overpass';

const roofer = [{ key: 'craft', value: 'roofer' }];
const el = (id: number, city: string | undefined, extra: Record<string, string> = {}) => ({
  type: 'node' as const,
  id,
  lat: 51.5,
  lon: 7.4,
  tags: { name: `Dach ${id}`, craft: 'roofer', ...(city ? { 'addr:city': city } : {}), ...extra },
});

describe('Overpass: ein Deutschland-Abruf für viele kleine Orte', () => {
  afterEach(() => vi.restoreAllMocks());

  it('Abfrage verlangt addr:city und deckt ganz Deutschland ab', () => {
    const ql = buildNationalOverpassQuery(roofer);
    expect(ql).toContain('["ISO3166-1"="DE"]');
    expect(ql).toContain('nwr["craft"="roofer"]["addr:city"](area.de)');
  });

  it('ruft Overpass nur einmal ab und liefert je Ort die passenden Betriebe', async () => {
    const fetchMock = vi.fn(
      async () =>
        new Response(JSON.stringify({ elements: [el(1, 'Thum'), el(2, 'Calw'), el(3, 'thum'), el(4, undefined)] }), {
          status: 200,
        }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const src = new OverpassLeadSource('https://example.invalid/api', 'test');
    const q = (city: string) => ({ city, branch: { key: 'dachdecker', osmTags: roofer } }) as never;
    const thum = await src.searchNational(q('Thum'));
    const calw = await src.searchNational(q('Calw'));
    const none = await src.searchNational(q('Nirgendwo'));
    expect(thum.places.map((p) => p.sourceId).sort()).toEqual(['node/1', 'node/3']);
    expect(calw.places.map((p) => p.sourceId)).toEqual(['node/2']);
    expect(none.places).toEqual([]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    vi.unstubAllGlobals();
  });
});
