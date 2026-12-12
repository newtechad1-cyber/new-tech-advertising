// Single source of truth for how New Tech Advertising describes where it works.
//
// NTA is a home-based service-area business: Rick works from a residence in
// Mason City, Iowa, so no street address is ever published (schema, pages,
// or Google Business Profile). Search engines get the city, region and the
// areas served instead. index.html carries a static copy of this data for
// crawlers that never run JavaScript; tests/service-area.test.mjs keeps the
// two in step.

export const NTA_BUSINESS_NAME = 'New Tech Advertising';
export const NTA_ALTERNATE_NAME = 'NTA';
export const NTA_PHONE = '+1-641-420-8816';
export const NTA_EMAIL = 'info@newtechadvertising.com';

// Stable profile link by Google's customer ID. It contains no map coordinates,
// so it keeps working after the profile's service area is corrected.
export const NTA_GOOGLE_BUSINESS_PROFILE_URL = 'https://www.google.com/maps?cid=2018403032397235359';

export const NTA_BASE_LOCATION = {
  locality: 'Mason City',
  region: 'IA',
  regionName: 'Iowa',
  postalCode: '50401',
  country: 'US',
};

// Local: the Mason City / Clear Lake area and nearby North Iowa towns.
export const NTA_LOCAL_SERVICE_AREA = [
  { name: 'Mason City', region: 'IA' },
  { name: 'Clear Lake', region: 'IA' },
  { name: 'Charles City', region: 'IA' },
  { name: 'Garner', region: 'IA' },
  { name: 'Forest City', region: 'IA' },
  { name: 'Hampton', region: 'IA' },
  { name: 'Northwood', region: 'IA' },
  { name: 'Osage', region: 'IA' },
];

// Regional: the rest of North Iowa, north-central Iowa (Fort Dodge, Webster
// City) and Southern Minnesota.
export const NTA_REGIONAL_SERVICE_AREA = [
  { name: 'Waverly', region: 'IA' },
  { name: 'Fort Dodge', region: 'IA' },
  { name: 'Webster City', region: 'IA' },
  { name: 'Albert Lea', region: 'MN' },
  { name: 'Austin', region: 'MN' },
  { name: 'Rochester', region: 'MN' },
];

export const NTA_REGIONS_SERVED = ['North Iowa', 'Southern Minnesota'];

export function serviceAreaSchema() {
  return [
    ...[...NTA_LOCAL_SERVICE_AREA, ...NTA_REGIONAL_SERVICE_AREA].map(({ name, region }) => ({
      '@type': 'City',
      name: `${name}, ${region}`,
    })),
    ...NTA_REGIONS_SERVED.map((name) => ({ '@type': 'AdministrativeArea', name })),
  ];
}

export function baseAddressSchema() {
  return {
    '@type': 'PostalAddress',
    addressLocality: NTA_BASE_LOCATION.locality,
    addressRegion: NTA_BASE_LOCATION.region,
    postalCode: NTA_BASE_LOCATION.postalCode,
    addressCountry: NTA_BASE_LOCATION.country,
  };
}

export function formatAreaList(areas) {
  const names = areas.map(({ name, region }) => `${name}, ${region}`);
  if (names.length < 2) return names.join('');
  return `${names.slice(0, -1).join('; ')}; and ${names[names.length - 1]}`;
}

// Google reviews as shown on the public profile. Update both numbers when the
// profile changes; never round up or estimate. Checked on Google Maps by
// Claude on 2026-12-12 (six 5-star reviews). Do NOT add AggregateRating
// schema for these: Google does not allow self-serving review markup.
export const NTA_GOOGLE_REVIEWS = { rating: '5.0', count: 6, checkedOn: '2026-12-12' };
