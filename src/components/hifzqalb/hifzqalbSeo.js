// Head data for /hifzqalb, shared by the page (Helmet) and the prerender script.
export const APP_URL = 'https://hifzqalb.hidayasoft.com/'
export const PAGE_URL = 'https://hidayasoft.com/hifzqalb'
export const PAGE_URL_BN = 'https://hidayasoft.com/hifzqalb?lang=bn'
export const SHARE_IMAGE = 'https://hidayasoft.com/og-hifzqalb.jpg'

export const getPageUrl = (language) => (language === 'bn' ? PAGE_URL_BN : PAGE_URL)

export function getStructuredData(language, seo) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${getPageUrl(language)}#webpage`,
        url: getPageUrl(language),
        name: seo.title,
        description: seo.description,
        isPartOf: { '@id': 'https://hidayasoft.com/#website' },
        about: { '@id': `${PAGE_URL}#app` },
        inLanguage: language,
      },
      {
        '@type': 'WebApplication',
        '@id': `${PAGE_URL}#app`,
        name: 'hifzQalb',
        url: APP_URL,
        description: seo.description,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        inLanguage: ['en', 'bn'],
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': 'https://hidayasoft.com/#organization' },
      },
    ],
  }
}
