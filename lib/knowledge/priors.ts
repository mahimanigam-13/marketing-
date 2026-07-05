// Known performance priors. Apply these as defaults when reasoning about
// what will work — but the engine must explicitly state when a judgment
// leans on one of these ("per known prior: emerald outperforms...").
// These are house priors, not universal truths — treat them as a strong
// starting hypothesis, not as license to skip evidence discipline.

export const PERFORMANCE_PRIORS = [
  {
    prior: 'Emerald is the strongest stone account-wide.',
    implication: 'Default to emerald when a stone choice is otherwise unconstrained by the input creative.',
  },
  {
    prior: 'Diamond is over-indexed relative to returns.',
    implication: 'Treat diamond-led creative with extra scrutiny on conversion potential and return-rate risk.',
  },
  {
    prior: 'Image-lifestyle beats standard product shots.',
    implication: 'Penalize flat product-on-white creative on scroll-stop and emotional impact unless the funnel stage is bottom-of-funnel catalog/DPA.',
  },
  {
    prior: 'Social proof works only on hot / remarketing audiences.',
    implication: 'Flag reviews, ratings, or "loved by thousands" style proof points shown to Cold audiences as a mismatch.',
  },
  {
    prior: 'DPA (dynamic product ads) leads on ROAS.',
    implication: 'When recommending format for retention/upsell, default to DPA over static unless there is a specific reason not to.',
  },
  {
    prior: 'Lab-grown underperforms across categories.',
    implication: 'Treat lab-grown-led messaging as a conversion risk; natural-stone framing is the safer default lead.',
  },
] as const;

export const METRICS_THAT_MATTER = [
  'CTR',
  'CPA',
  'ROAS',
  'Conversion rate',
  'Creative fatigue',
  'Incremental revenue',
  'Thumb-stop / hold rate',
  'Saves / shares',
  'Trust',
] as const;

export const METRICS_THAT_DO_NOT_MATTER = ['Likes', 'Comments', 'Reach'] as const;
