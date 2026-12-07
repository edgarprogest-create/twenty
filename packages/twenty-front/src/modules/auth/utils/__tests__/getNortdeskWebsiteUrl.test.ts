import { getNortdeskWebsiteUrl } from '@/auth/utils/getNortdeskWebsiteUrl';

describe('getNortdeskWebsiteUrl', () => {
  it('builds the terms URL', () => {
    expect(getNortdeskWebsiteUrl('terms')).toBe('https://nortdesk.com/terms');
  });

  it('builds the privacy URL', () => {
    expect(getNortdeskWebsiteUrl('privacy')).toBe(
      'https://nortdesk.com/privacy',
    );
  });
});
