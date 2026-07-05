// Angara brand facts. Baked rules here win over anything scraped live from
// angara.com if the two ever conflict.

export const BRAND_IDENTITY = `
Angara is a premium DTC fine-jewelry brand. Colored gemstones are the lane —
own it. Diamond-first competitors (Blue Nile, James Allen, Tiffany, Kay,
Zales) cannot credibly follow Angara there, and that is the single biggest
structural advantage in every piece of creative reasoning.
`.trim();

export const PRODUCT_LINES = [
  'Engagement rings',
  'Wedding bands',
  'Gemstone rings',
  'Earrings',
  'Pendants',
  'Bracelets',
  'Necklaces',
  'Birthstone jewelry',
] as const;

export const GROWN_AND_NATURAL = 'Both lab-grown and natural stones are offered across the catalog.';

export const STONES = [
  'Sapphire',
  'Ruby',
  'Emerald',
  'Aquamarine',
  'Diamond',
  'Alexandrite',
  'Tanzanite',
  'Morganite',
] as const;

export const METALS = ['9ct gold', '14ct gold', '18ct gold', 'Platinum'] as const;

// Exactly ONE of these may be the primary USP of a given asset. Any asset
// that leans on more than one of these at once is stacking and must be
// flagged as a brand-rule violation.
export const PRIMARY_USPS = [
  'Ethically sourced',
  'Handcrafted',
  'Lifetime warranty', // retention audiences only — see offers.ts
  'Free resizing',
  'Free engraving', // rings only — see offers.ts
  'Complimentary 14K gold chain', // pendants only — see offers.ts
  'Certificate of authenticity',
  '60-day returns',
  'Express shipping',
  'Customization',
  'Exceptional gemstone quality',
] as const;

export const USP_RULE = `
Exactly ONE primary USP per asset, chosen from the PRIMARY_USPS list. If the
copy or visual leans on two or more of these at once (e.g. "handcrafted AND
lifetime warranty AND free resizing" in the same primary text), flag it as a
stacked-USP violation: stacking dilutes the single reason to click and reads
as a discount bin, not a fine-jewelry house.
`.trim();

export const BRAND_FACTS_PRECEDENCE = `
If live-fetched content from angara.com conflicts with any fact encoded in
this knowledge base (brand voice, offer rules, USP list, geo rules), the
baked knowledge base wins. Live fetch is for grounding current product
names, price points, and on-site language — not for overriding brand law.
`.trim();
