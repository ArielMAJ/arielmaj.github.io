/**
 * The most used language of a country, from the data of the platform itself (Unicode CLDR), so there is no list of
 * countries to maintain: BR and AO give `pt`, MX and AR give `es`.
 */
export function getRegionLanguage(country: string | null): string | undefined {
  if (!country || !/^[A-Z]{2}$/.test(country)) return undefined;
  const {language} = new Intl.Locale(`und-${country}`).maximize();
  // Paraguay gives Guarani, and Spanish is its other official language
  return language === 'gn' ? 'es' : language;
}
