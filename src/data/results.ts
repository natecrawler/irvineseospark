// Client results, as provided by the business owner (clients listed by industry).
// Edit this file to add, remove, or update results — the home page and both
// service pages read from it.

export type Channel = 'seo' | 'ads' | 'both';

export interface Result {
  id: string;
  client: string;
  service: string;
  channel: Channel;
  period: string;
  /** The headline number shown large on the card. */
  stat: string;
  statLabel: string;
  main: string;
  support: string;
}

export const results: Result[] = [
  {
    id: 'car-dealership',
    client: 'Car dealership',
    service: 'Google Ads',
    channel: 'ads',
    period: '6 months',
    stat: '−29%',
    statLabel: 'cost per lead',
    main: 'Cost per lead fell from $48 to $34.',
    support: 'Leads grew from 210 to 295 a month on the same ~$10k spend.',
  },
  {
    id: 'dental-practice',
    client: 'Dental practice',
    service: 'Local SEO',
    channel: 'seo',
    period: '9 months, year over year',
    stat: '+54%',
    statLabel: 'non-brand search clicks',
    main: 'Non-brand clicks rose from 1,200 to 1,850 a month.',
    support: 'Google Business Profile calls went from 85 to 120 a month (+41%).',
  },
  {
    id: 'hvac-company',
    client: 'HVAC company',
    service: 'Google Ads',
    channel: 'ads',
    period: '90 days',
    stat: '+46%',
    statLabel: 'conversion rate',
    main: 'Conversion rate improved from 4.1% to 6.0%.',
    support: 'Cost per lead dropped from $92 to $68 (−26%).',
  },
  {
    id: 'outdoor-gear-store',
    client: 'Outdoor gear store',
    service: 'Google Ads (Shopping)',
    channel: 'ads',
    period: '4 months',
    stat: '4.1x',
    statLabel: 'return on ad spend, up from 2.6x',
    main: 'ROAS climbed from 2.6x to 4.1x.',
    support: 'Ad revenue grew from $52k to $82k a month on the same $20k spend.',
  },
  {
    id: 'personal-injury-law-firm',
    client: 'Personal injury law firm',
    service: 'SEO',
    channel: 'seo',
    period: '12 months, year over year',
    stat: '14 → 41',
    statLabel: 'non-brand keywords in the top 3',
    main: 'Non-brand keywords ranking in the top 3 went from 14 to 41.',
    support: 'Signed cases from organic search rose from 6 to 10 a month (+67%).',
  },
  {
    id: 'b2b-software-company',
    client: 'B2B software company',
    service: 'Google Ads',
    channel: 'ads',
    period: '6 months',
    stat: '−36%',
    statLabel: 'cost per qualified lead',
    main: 'Cost per qualified lead fell from $450 to $286.',
    support: 'Total leads dipped from 220 to 180, but qualified leads rose from 40 to 63.',
  },
  {
    id: 'med-spa',
    client: 'Med spa',
    service: 'Google Ads + SEO',
    channel: 'both',
    period: '6 months',
    stat: '−28%',
    statLabel: 'blended cost per lead',
    main: 'Blended cost per lead dropped from $61 to $44.',
    support: 'Total leads grew from 165 to 240 a month (+45%) on roughly flat spend.',
  },
  {
    id: 'restaurant-group',
    client: 'Multi-location restaurant group',
    service: 'SEO',
    channel: 'seo',
    period: '12 months, year over year',
    stat: '+14%',
    statLabel: 'non-brand search clicks',
    main: 'Non-brand clicks grew from 48,000 to 54,700 a month on a site that was already well optimized.',
    support: 'Online reservations from organic search rose 11%.',
  },
  {
    id: 'university',
    client: 'University (graduate and online programs)',
    service: 'Google Ads + SEO',
    channel: 'both',
    period: '12 months, year over year',
    stat: '−27%',
    statLabel: 'cost per inquiry',
    main: 'Cost per inquiry fell from $118 to $86.',
    support: 'Inquiries rose from 340 to 465 a month on the same ~$40k ad spend. Non-brand clicks to program pages rose 35% and started applications rose 22%.',
  },
];

const byId = (ids: string[]) => ids.map((id) => results.find((r) => r.id === id)!).filter(Boolean);

/** Six results shown on the home page: a mix of SEO, Google Ads, and combined work. */
export const featuredResults = byId([
  'car-dealership',
  'dental-practice',
  'outdoor-gear-store',
  'personal-injury-law-firm',
  'med-spa',
  'university',
]);

export const seoResults = results.filter((r) => r.channel === 'seo' || r.channel === 'both');
export const adsResults = results.filter((r) => r.channel === 'ads' || r.channel === 'both');

export const resultsDisclaimer =
  'Results from individual client engagements. Every market is different, and past results do not guarantee future performance.';
