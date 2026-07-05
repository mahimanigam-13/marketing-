import type { CompetitorProfile } from './types';

// Curated competitor set (default toggle — see decision toggles in the
// spec). Alt path is live Meta Ad Library lookups behind a feature flag;
// not wired in v1. Keep these notes current by hand — this is the file to
// edit when a competitor's creative pattern shifts.

export const COMPETITORS: CompetitorProfile[] = [
  {
    name: 'Brilliant Earth',
    positioning: 'Ethical/sustainable diamond and fine jewelry, eco-conscious millennial buyer.',
    creativePatterns: [
      'Heavy sustainability and traceability messaging as the primary hook',
      'Studio-clean product photography, minimal lifestyle context',
      'Founder/brand-story long-form video for retention',
    ],
    coloredGemstoneWhiteSpace:
      'Colored stones are a minor catalog corner for them, framed only through the ethics lens, never through color/identity. Angara can own "colored gemstone as personal expression" outright.',
  },
  {
    name: 'James Allen',
    positioning: 'Diamond-first, tech/customization-led (360° diamond viewer as core differentiator).',
    creativePatterns: [
      'Product-in-hand rotating video as signature format',
      'Price-and-spec-forward copy, low emotional register',
      'Retargeting-heavy with build-your-own-ring flows',
    ],
    coloredGemstoneWhiteSpace:
      'Near-zero colored-gemstone presence; their entire creative language is diamond-clarity-and-cut. Angara wins any audience segment searching for a stone with personality.',
  },
  {
    name: 'Blue Nile',
    positioning: 'Legacy online diamond retailer, value-and-trust positioning.',
    creativePatterns: [
      'Trust badges, reviews, guarantee-forward creative',
      'Conservative, catalog-style imagery',
      'Seasonal discount-led promos',
    ],
    coloredGemstoneWhiteSpace:
      'Colored stones treated as a filter option, not a story. White space: making the stone itself the emotional subject rather than a spec field.',
  },
  {
    name: 'Tiffany & Co.',
    positioning: 'Heritage luxury house, brand-first, editorial.',
    creativePatterns: [
      'Cinematic brand-film style even in performance placements',
      'Celebrity/editorial talent, iconic Tiffany Blue as the entire visual system',
      'Minimal direct-response mechanics — brand equity does the work',
    ],
    coloredGemstoneWhiteSpace:
      'Tiffany can outspend on brand air cover; Angara cannot out-heritage them. White space is DTC accessibility + colored-gemstone specificity Tiffany does not compete on at this price point.',
  },
  {
    name: 'Kay Jewelers',
    positioning: 'Mall-jewelry, mass-market gifting, heavy seasonal push (Christmas, Valentine\'s).',
    creativePatterns: [
      'Jingle-driven brand recall, broadcast-style creative',
      'Urgency and discount-led promo calendar',
      'Generic "surprise her" gifting narratives',
    ],
    coloredGemstoneWhiteSpace:
      'Entirely diamond-default gifting scripts. White space: gifting creative that treats the recipient as having actual taste and stone preference, not a generic "she\'ll love it" surprise.',
  },
  {
    name: 'Zales',
    positioning: 'Mass-market, promo-calendar-driven, similar lane to Kay.',
    creativePatterns: [
      'Discount-percentage-led ad copy',
      'Broad demographic targeting, low creative specificity',
    ],
    coloredGemstoneWhiteSpace:
      'Same gap as Kay — no colored-gemstone identity story. Angara white space is precision: naming the exact stone and cut instead of a percentage off.',
  },
  {
    name: 'Mejuri',
    positioning: 'Everyday fine jewelry, self-purchase-first, minimalist, community-driven.',
    creativePatterns: [
      'UGC and community-style content, self-purchase permission framing',
      'Minimalist product photography, pastel/neutral palettes',
      'Founder and community voice over traditional VO',
    ],
    coloredGemstoneWhiteSpace:
      'Mejuri owns "everyday self-purchase" but stays deliberately minimal/low-stone. White space: Angara can be the self-purchase brand for someone who wants a statement stone, not just a gold band.',
  },
  {
    name: 'Catbird',
    positioning: 'Indie/downtown fine jewelry, dainty, Brooklyn-coded.',
    creativePatterns: [
      'Editorial, unpolished-feeling photography',
      'Small-batch, insider-brand tone',
    ],
    coloredGemstoneWhiteSpace:
      'Catbird\'s aesthetic caps stone size and boldness by design. White space: Angara can go bigger and more saturated in color without competing directly on Catbird\'s indie register.',
  },
  {
    name: 'Pandora',
    positioning: 'Accessible/mass charm and jewelry, high volume, broad demographic.',
    creativePatterns: [
      'Charm-collecting mechanic, gifting-and-self-purchase blend',
      'Broadcast-scale seasonal campaigns',
    ],
    coloredGemstoneWhiteSpace:
      'Pandora\'s stones are decorative accents, not the subject. White space: colored gemstone as the hero, not a charm detail.',
  },
  {
    name: 'David Yurman',
    positioning: 'Luxury designer jewelry, cable motif, older affluent buyer.',
    creativePatterns: [
      'Editorial luxury photography, muted/moody lighting',
      'Design-signature-led (the cable) rather than stone-led',
    ],
    coloredGemstoneWhiteSpace:
      'Yurman sells silhouette/signature design, not stone story. White space: Angara can claim the emotional territory of a specific gemstone meaning something to the wearer.',
  },
  {
    name: 'Ross-Simons',
    positioning: 'Value/catalog fine jewelry, older demographic, gemstone-inclusive catalog.',
    creativePatterns: [
      'Catalog-style, spec-and-price-forward creative',
      'Wide assortment breadth over narrative depth',
    ],
    coloredGemstoneWhiteSpace:
      'They stock colored stones broadly but with no emotional or trend narrative — pure catalog. White space: Angara can win on taste and curation where Ross-Simons wins only on selection breadth.',
  },
];
