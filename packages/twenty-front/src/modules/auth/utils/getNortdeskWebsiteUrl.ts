const NORTDESK_WEBSITE_HREF = 'https://nortdesk.com';

type NortdeskWebsitePage = 'terms' | 'privacy';

export const getNortdeskWebsiteUrl = (page: NortdeskWebsitePage): string =>
  new URL(`/${page}`, NORTDESK_WEBSITE_HREF).toString();
