import { NTA_GOOGLE_BUSINESS_PROFILE_URL } from './serviceArea.js';

export const NTA_SOCIAL_LINKS = {
  facebook: {
    label: 'Facebook',
    url: 'https://www.facebook.com/newtechadvertising/',
  },
  instagram: {
    label: 'Instagram',
    url: 'https://www.instagram.com/hesse2882',
  },
  linkedin: {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/rick-hesse-64755946/',
  },
  googleBusiness: {
    label: 'Google Business Profile',
    url: NTA_GOOGLE_BUSINESS_PROFILE_URL,
  },
  youtube: {
    label: 'YouTube',
    url: 'https://www.youtube.com/channel/UCdGaYoTxcO-W6wuC3iDqFDg',
  },
};

// Organization-level profiles only (excludes personal LinkedIn/Instagram profiles
// so search engines keep the Organization and Person entities distinct).
export const NTA_ORG_SOCIAL_PROFILE_URLS = [
  NTA_SOCIAL_LINKS.facebook.url,
  NTA_SOCIAL_LINKS.googleBusiness.url,
  NTA_SOCIAL_LINKS.youtube.url,
];

export const NTA_SOCIAL_PROFILE_URLS = Object.values(NTA_SOCIAL_LINKS).map(({ url }) => url);

export const RICK_SOCIAL_PROFILE_URLS = [
  NTA_SOCIAL_LINKS.instagram.url,
  NTA_SOCIAL_LINKS.linkedin.url,
  NTA_SOCIAL_LINKS.youtube.url,
];
