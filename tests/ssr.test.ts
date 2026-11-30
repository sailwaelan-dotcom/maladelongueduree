import { describe, expect, it } from 'vitest';
import { renderApp } from '../src/entry-server';
import {
  IS_PUBLIC_RELEASE,
  isLocalePublic,
  RULES_VERIFIED_AT,
  RULESET_METADATA,
} from '../src/rules/registry';

describe('SSR static pre-rendering (FR & NL)', () => {
  it('renders non-empty French and Dutch HTML with Q1, banner, and zero inline styles', () => {
    const frOut = renderApp('fr');
    expect(frOut.html).toContain('maladelongueduree.be');
    expect(frOut.html).toContain('Salarié du secteur privé');
    expect(frOut.html).toContain('Pour moi-même');
    expect(frOut.html).toContain('J’aide un proche');
    expect(frOut.html).toContain('Médecin / Assistant social');
    expect(frOut.html).toContain('Assurez-vous d’avoir ces informations');
    expect(frOut.html).toContain('validation terrain');
    expect(frOut.html).not.toContain('style="');
    expect(frOut.head).toContain('hreflang="fr"');
    expect(frOut.head).toContain('hreflang="nl"');
    expect(frOut.head).toContain("connect-src 'none'");
    if (!isLocalePublic('fr')) {
      expect(frOut.head).toContain('noindex, nofollow, noarchive');
    }

    const nlOut = renderApp('nl');
    expect(nlOut.html).toContain('maladelongueduree.be');
    expect(nlOut.html).toContain('Werknemer in de privésector');
    expect(nlOut.html).toContain('Voor mezelf');
    expect(nlOut.html).toContain('Ik help een naaste');
    expect(nlOut.html).toContain('Arts / Sociaal assistent');
    expect(nlOut.html).toContain('Zorg dat u deze gegevens bij de hand hebt');
    expect(nlOut.html).toContain('praktijkvalidatie');
    expect(nlOut.html).not.toContain('style="');
    expect(nlOut.head).toContain('nl_BE');
    if (!isLocalePublic('nl')) {
      expect(nlOut.head).toContain('noindex, nofollow, noarchive');
    }
    expect(IS_PUBLIC_RELEASE).toBe(false);
  });

  it('renders FR and NL About pages with disclaimer, RGPD block, grey zones, and encoded official sources', () => {
    const frAbout = renderApp('fr', 'about');
    expect(frAbout.html).toContain('Clause de non-responsabilité et litiges');
    expect(frAbout.html).toContain(RULES_VERIFIED_AT);
    expect(frAbout.html).toContain(RULESET_METADATA.version);
    expect(frAbout.html).toContain('Meeus/Jones/Butcher');
    expect(frAbout.html).toContain('R-01');
    expect(frAbout.html).toContain('R-16');
    expect(frAbout.html).toContain('ejustice.just.fgov.be');
    expect(frAbout.html).toContain('2026001717');
    expect(frAbout.html).toContain('2022043203');
    expect(frAbout.html).toContain('autoriteprotectiondonnees.be');
    expect(frAbout.html).toContain('inami.fgov.be');
    expect(frAbout.html).toContain('leforem.be');
    expect(frAbout.html).toContain('G-01');
    expect(frAbout.html).toContain('G-12');
    expect(frAbout.html).not.toContain('style="');
    expect(frAbout.head).toContain('https://maladelongueduree.be/fr/a-propos/');
    expect(frAbout.head).toContain('https://maladelongueduree.be/nl/over/');

    const nlAbout = renderApp('nl', 'about');
    expect(nlAbout.html).toContain('Vrijwaringsclausule en uitsluiting van aansprakelijkheid');
    expect(nlAbout.html).toContain(RULESET_METADATA.version);
    expect(nlAbout.html).toContain('Meeus/Jones/Butcher');
    expect(nlAbout.html).toContain('R-16');
    expect(nlAbout.html).toContain('2026001717');
    expect(nlAbout.html).toContain('2022043203');
    expect(nlAbout.html).toContain('gegevensbeschermingsautoriteit.be');
    expect(nlAbout.html).toContain('riziv.fgov.be');
    expect(nlAbout.html).toContain('vdab.be');
    expect(nlAbout.html).not.toContain('style="');
  });
});
