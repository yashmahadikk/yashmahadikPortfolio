-- Read-only verification for the case-study metadata migration.
-- Execute after the preflight and (if separately authorized) forward migration.
-- Output is limited to slugs and public listing metadata.

WITH expected(slug, title, category) AS (
  VALUES
    ('zepto', 'Zepto notifications: earning repeat orders without notification fatigue', 'independent-research'),
    ('amazon-prime', 'Prime Video discovery: helping viewers choose with less uncertainty', 'product-concept'),
    ('sprintup', 'SprintUp: turning meeting commitments into reviewable tasks', 'product-concept'),
    ('electronic-soundbook', 'Electronic Soundbook: designing reliable toddler interaction within a $7 cost target', 'product-work'),
    ('design-system-evolution', 'Design systems as an internal product: adoption, governance, and trust', 'strategy-essay'),
    ('product-strategy-deep-dive', 'From competing opportunities to a testable product strategy', 'strategy-essay'),
    ('instamart-pickup', 'Should Instamart offer store pickup?', 'independent-research'),
    ('the-hindu', 'The Hindu: testing whether a better next read builds a subscription habit', 'independent-research'),
    ('swiggy', 'Swiggy reviews: reducing contribution effort without manufacturing opinions', 'independent-research'),
    ('netflix', 'Recommendation quality beyond clicks: a Netflix-inspired evaluation framework', 'strategy-essay'),
    ('harley-davidson', 'Harley-Davidson: testing a heritage-led growth strategy under an uncertain transition', 'strategy-essay'),
    ('yeezy', 'YEEZY and intentional friction: where brand desire and usability diverge', 'strategy-essay'),
    ('figma', 'Figma''s adoption loop: collaboration, distribution, and monetization trade-offs', 'strategy-essay'),
    ('chase', 'Chase Compass: testing financial task success beyond feature engagement', 'product-concept'),
    ('cred', 'CRED rewards: making value understandable without forcing a daily habit', 'product-concept'),
    ('notion', 'Contextual AI in a workspace: value, trust, and cost of completing a task', 'strategy-essay'),
    ('jpmc-india', 'Project Uday: evaluating a hypothetical Chase retail expansion in India', 'strategy-essay'),
    ('email-lookup-confidence', 'Email Lookup: when returning no match is the better product decision', 'product-work'),
    ('sprintup-postmortem', 'SprintUp: reassessing an AI project manager when differentiation narrowed', 'retrospective'),
    ('agar-unit-economics', 'AGAR: finding a viable first experience for AI-native streaming', 'product-concept'),
    ('csv-import-activation', 'CSV Import: helping migrating teams reach first value without buying the same leads twice', 'product-work'),
    ('interview-simulator-retention', 'Beyond the first practice session: an investigation plan for a voice interview simulator', 'independent-research')
)
SELECT
  expected.slug,
  expected.title AS manifest_title,
  expected.category AS manifest_content_type,
  to_jsonb(case_studies) ->> 'id' AS stable_id,
  to_jsonb(case_studies) ->> 'title' AS database_title,
  to_jsonb(case_studies) ->> 'category' AS database_category,
  CASE
    WHEN to_jsonb(case_studies) ->> 'slug' IS NULL THEN 'missing database row; expected until separately reviewed insert'
    WHEN case_studies.title = expected.title AND case_studies.category = expected.category THEN 'matches manifest'
    ELSE 'mismatch; review before any update'
  END AS status
FROM expected
LEFT JOIN public.case_studies AS case_studies
  ON to_jsonb(case_studies) ->> 'slug' = expected.slug
ORDER BY expected.slug;

-- Verify backup coverage without exposing the prior copy values.
SELECT COUNT(*) AS captured_original_rows
FROM public.case_study_metadata_backup_20261201;
