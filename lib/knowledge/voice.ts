// Angara brand voice law. These are hard rules, not style preferences —
// violations must be auto-detected and quoted verbatim in output.

export const VOICE_NEVER = [
  'Exclamation marks',
  '"Shop Now" as a CTA',
  '"Exclusive"',
  'Urgency / time-scarcity language (e.g. "limited time", "don\'t miss out", "act fast", "ends soon")',
  'Generic superlatives (e.g. "stunning", "beautiful", "amazing", "gorgeous")',
  'Clichés',
  'AI-sounding phrasing (e.g. "elevate your look", "unlock", "in today\'s world", "game-changing")',
] as const;

export const VOICE_ALWAYS = [
  'Lead with emotion or identity, not features',
  'Specificity over generality — name the stone, the moment, the person, not "jewelry for every occasion"',
  'Write as if the reader already wears the piece — assume ownership, not aspiration-from-zero',
] as const;

export const VOICE_REGISTER = `
Luxury, warm, minimal. Opulent but restrained — richness implied, never
shouted. Heritage-Indian sensibility (think Taj, Oberoi, Sabyasachi):
craftsmanship, permanence, quiet confidence. Jewel-tone, not pastel;
considered, not chatty.
`.trim();

export const APPROVED_CTAS = ['Explore', 'Find yours', 'See the collection'] as const;

export const BANNED_CTA_PATTERNS = ['shop now', 'buy now', 'order now', 'shop today'];

export const URGENCY_PATTERNS = [
  'limited time',
  "don't miss out",
  'dont miss out',
  'act fast',
  'ends soon',
  'while supplies last',
  'hurry',
  'today only',
  'last chance',
  'selling out',
  'almost gone',
];

export const BANNED_SUPERLATIVES = [
  'stunning',
  'beautiful',
  'amazing',
  'gorgeous',
  'breathtaking',
  'incredible',
  'must-have',
  'perfect',
];

export const AI_TELLS = [
  'elevate your look',
  'elevate your style',
  'unlock',
  "in today's world",
  'game-changing',
  'unleash',
  'seamlessly',
  'dive into',
  'discover the magic',
];
