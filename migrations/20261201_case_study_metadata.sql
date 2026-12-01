-- Review-only metadata migration for the 17 pre-existing case-study rows.
-- NOT APPLIED in this session. The live schema was not available through the
-- Supabase MCP. This transaction aborts unless the assumed columns and unique
-- slug index are confirmed; run the read-only preflight first and inspect the
-- intended database target before any application.
--
-- Assumed fields, inferred from the checked-in archive query/normalizer:
-- public.case_studies(slug, title, description, category, featured, id).
-- Existing IDs, links, deck URLs, publication fields, and relationships are not
-- updated. The five new records remain in the checked-in manifest until their
-- required insert fields/defaults and verified slug constraint are confirmed.

BEGIN;

-- Replace the placeholders only after reviewing the read-only preflight output.
-- The default values intentionally cause the guard below to abort.
SET LOCAL portfolio.case_study_metadata_reviewed = 'no';
SET LOCAL portfolio.case_study_metadata_expected_fingerprint = 'REPLACE_WITH_PREFLIGHT_FINGERPRINT';

DO $$
DECLARE
  missing_columns text;
  old_slug_count integer;
  unique_slug_index boolean;
  expected_fingerprint text;
  actual_fingerprint text;
BEGIN
  IF current_setting('portfolio.case_study_metadata_reviewed', true) IS DISTINCT FROM 'yes' THEN
    RAISE EXCEPTION 'Review the preflight output and set portfolio.case_study_metadata_reviewed to yes before applying.';
  END IF;

  expected_fingerprint := current_setting('portfolio.case_study_metadata_expected_fingerprint', true);
  IF expected_fingerprint IS NULL OR expected_fingerprint = 'REPLACE_WITH_PREFLIGHT_FINGERPRINT' THEN
    RAISE EXCEPTION 'Paste the reviewed metadata fingerprint from the read-only preflight.';
  END IF;

  IF to_regclass('public.case_studies') IS NULL THEN
    RAISE EXCEPTION 'Expected public.case_studies does not exist; stop and inspect the live schema.';
  END IF;

  SELECT string_agg(required.column_name, ', ')
  INTO missing_columns
  FROM (VALUES ('slug'), ('title'), ('description'), ('category'), ('featured')) AS required(column_name)
  WHERE NOT EXISTS (
    SELECT 1
    FROM information_schema.columns AS existing
    WHERE existing.table_schema = 'public'
      AND existing.table_name = 'case_studies'
      AND existing.column_name = required.column_name
  );

  IF missing_columns IS NOT NULL THEN
    RAISE EXCEPTION 'Required case_studies columns are missing: %; do not adapt silently.', missing_columns;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM information_schema.columns AS existing
    WHERE existing.table_schema = 'public'
      AND existing.table_name = 'case_studies'
      AND (
        (existing.column_name = 'featured' AND existing.data_type <> 'boolean')
        OR (existing.column_name IN ('slug', 'title', 'description', 'category')
            AND existing.data_type NOT IN ('text', 'character varying', 'character'))
      )
  ) THEN
    RAISE EXCEPTION 'case_studies metadata column types differ from the reviewed text/boolean assumptions.';
  END IF;

  SELECT EXISTS (
    SELECT 1
    FROM pg_index AS index_info
    JOIN pg_class AS table_class ON table_class.oid = index_info.indrelid
    JOIN pg_namespace AS table_schema ON table_schema.oid = table_class.relnamespace
    JOIN pg_attribute AS indexed_column
      ON indexed_column.attrelid = table_class.oid
     AND indexed_column.attnum = index_info.indkey[0]
    WHERE table_schema.nspname = 'public'
      AND table_class.relname = 'case_studies'
      AND index_info.indisunique
      AND index_info.indisvalid
      AND index_info.indpred IS NULL
      AND index_info.indnatts = 1
      AND indexed_column.attname = 'slug'
  ) INTO unique_slug_index;

  IF NOT unique_slug_index THEN
    RAISE EXCEPTION 'A valid unique index on case_studies.slug was not verified; stop before updating.';
  END IF;

  SELECT COUNT(DISTINCT slug)
  INTO old_slug_count
  FROM public.case_studies
  WHERE slug = ANY (ARRAY[
    'zepto', 'amazon-prime', 'sprintup', 'electronic-soundbook',
    'design-system-evolution', 'product-strategy-deep-dive', 'instamart-pickup',
    'the-hindu', 'swiggy', 'netflix', 'harley-davidson', 'yeezy', 'figma',
    'chase', 'cred', 'notion', 'jpmc-india'
  ]::text[]);

  IF old_slug_count <> 17 THEN
    RAISE EXCEPTION 'Expected exactly 17 original slugs; found %. Review missing/renamed records before migration.', old_slug_count;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM public.case_studies
    WHERE slug = ANY (ARRAY[
      'zepto', 'amazon-prime', 'sprintup', 'electronic-soundbook',
      'design-system-evolution', 'product-strategy-deep-dive', 'instamart-pickup',
      'the-hindu', 'swiggy', 'netflix', 'harley-davidson', 'yeezy', 'figma',
      'chase', 'cred', 'notion', 'jpmc-india'
    ]::text[])
    GROUP BY slug
    HAVING COUNT(*) <> 1
  ) THEN
    RAISE EXCEPTION 'One or more original slugs are duplicated; no rows updated.';
  END IF;

  PERFORM 1
  FROM public.case_studies AS case_studies
  WHERE case_studies.slug = ANY (ARRAY[
    'zepto', 'amazon-prime', 'sprintup', 'electronic-soundbook',
    'design-system-evolution', 'product-strategy-deep-dive', 'instamart-pickup',
    'the-hindu', 'swiggy', 'netflix', 'harley-davidson', 'yeezy', 'figma',
    'chase', 'cred', 'notion', 'jpmc-india'
  ]::text[])
  FOR UPDATE;

  SELECT md5(string_agg(
    concat_ws(chr(31),
      coalesce(to_jsonb(case_studies) ->> 'slug', '<null>'),
      coalesce(to_jsonb(case_studies) ->> 'title', '<null>'),
      coalesce(to_jsonb(case_studies) ->> 'description', '<null>'),
      coalesce(to_jsonb(case_studies) ->> 'category', '<null>'),
      coalesce(to_jsonb(case_studies) ->> 'featured', '<null>'),
      coalesce(to_jsonb(case_studies) ->> 'updated_at', '<null>')
    ), chr(10) ORDER BY to_jsonb(case_studies) ->> 'slug'
  ))
  INTO actual_fingerprint
  FROM public.case_studies AS case_studies
  WHERE to_jsonb(case_studies) ->> 'slug' = ANY (ARRAY[
    'zepto', 'amazon-prime', 'sprintup', 'electronic-soundbook',
    'design-system-evolution', 'product-strategy-deep-dive', 'instamart-pickup',
    'the-hindu', 'swiggy', 'netflix', 'harley-davidson', 'yeezy', 'figma',
    'chase', 'cred', 'notion', 'jpmc-india'
  ]::text[]);

  IF actual_fingerprint IS DISTINCT FROM expected_fingerprint THEN
    RAISE EXCEPTION 'Preflight fingerprint changed; review current rows again and do not overwrite newer edits.';
  END IF;
END $$;

-- A restricted snapshot captures the actual pre-migration values at execution
-- time. It stores only metadata fields changed below; no unrelated row data.
CREATE TABLE IF NOT EXISTS public.case_study_metadata_backup_20261201 (
  slug text PRIMARY KEY,
  prior_values jsonb NOT NULL,
  captured_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.case_study_metadata_backup_20261201 ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.case_study_metadata_backup_20261201 FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.case_study_metadata_backup_20261201 TO service_role;

INSERT INTO public.case_study_metadata_backup_20261201 (slug, prior_values)
SELECT
  case_studies.slug,
  jsonb_build_object(
    'title', case_studies.title,
    'description', case_studies.description,
    'category', case_studies.category,
    'featured', case_studies.featured
  )
FROM public.case_studies AS case_studies
WHERE case_studies.slug = ANY (ARRAY[
  'zepto', 'amazon-prime', 'sprintup', 'electronic-soundbook',
  'design-system-evolution', 'product-strategy-deep-dive', 'instamart-pickup',
  'the-hindu', 'swiggy', 'netflix', 'harley-davidson', 'yeezy', 'figma',
  'chase', 'cred', 'notion', 'jpmc-india'
]::text[])
ON CONFLICT (slug) DO NOTHING;

WITH updates(slug, title, description, category, featured) AS (
  VALUES
    ('zepto', 'Zepto notifications: earning repeat orders without notification fatigue', 'An independent product teardown of promotional notification relevance, customer control, and a proposed test of incremental completed orders—not notification opens.', 'independent-research', false),
    ('amazon-prime', 'Prime Video discovery: helping viewers choose with less uncertainty', 'Concept screens for availability clarity, intent-led discovery, and recovery from empty search. The proposed design work is not presented as a shipped change or measured lift.', 'product-concept', false),
    ('sprintup', 'SprintUp: turning meeting commitments into reviewable tasks', 'The original product definition narrows meeting intelligence to draft action items, source timestamps, human review, and approved task creation. It records a proposal, not validated product-market fit.', 'product-concept', false),
    ('electronic-soundbook', 'Electronic Soundbook: designing reliable toddler interaction within a $7 cost target', 'A physical-product development case spanning small-sample parent research, hardware and manufacturing trade-offs, safety gates, content, and channel economics. Deck results remain author-reported.', 'product-work', true),
    ('design-system-evolution', 'Design systems as an internal product: adoption, governance, and trust', 'An explicitly illustrative operating-model proposal for measuring design/code parity, accessibility, adoption, ownership, and migration cost without inventing client results.', 'strategy-essay', false),
    ('product-strategy-deep-dive', 'From competing opportunities to a testable product strategy', 'A methodology essay using a clearly hypothetical capacity-constrained product example to show sequencing, deferral, evidence thresholds, and stop/scale decisions.', 'strategy-essay', false),
    ('instamart-pickup', 'Should Instamart offer store pickup?', 'Independent product research on the trade-off between delivery convenience and pickup economics, with a transparent illustrative model and a decision against general rollout pending evidence.', 'independent-research', true),
    ('the-hindu', 'The Hindu: testing whether a better next read builds a subscription habit', 'A proposed article-end discovery experiment that separates useful reading from shallow engagement and rebuilds the subscription arithmetic with explicit assumptions.', 'independent-research', false),
    ('swiggy', 'Swiggy reviews: reducing contribution effort without manufacturing opinions', 'A review-flow proposal centered on editable transcription of a customer''s own words, with separate measures for review quality, effort, trust, and downstream shopper decisions.', 'independent-research', false),
    ('netflix', 'Recommendation quality beyond clicks: a Netflix-inspired evaluation framework', 'A technical and product analysis of retrieval, ranking, cold start, diversity, and how offline relevance can diverge from successful discovery and satisfaction.', 'strategy-essay', false),
    ('harley-davidson', 'Harley-Davidson: testing a heritage-led growth strategy under an uncertain transition', 'A strategy essay comparing owner value, lower entry barriers, and heritage messaging as distinct bets, with dealer economics and transition scenarios made explicit.', 'strategy-essay', false),
    ('yeezy', 'YEEZY and intentional friction: where brand desire and usability diverge', 'A critical essay separating cultural demand, scarcity, distribution, resale, and checkout usability instead of attributing commercial outcomes to poor UX.', 'strategy-essay', false),
    ('figma', 'Figma''s adoption loop: collaboration, distribution, and monetization trade-offs', 'A dated strategy analysis of collaborator value, product-led distribution, and monetization choices, without claiming access to Figma''s internal reasoning.', 'strategy-essay', false),
    ('chase', 'Chase Compass: testing financial task success beyond feature engagement', 'A financial-planning concept that treats task completion and user control as the goal, not maximizing app engagement or assigning opaque financial-health scores.', 'product-concept', false),
    ('cred', 'CRED rewards: making value understandable without forcing a daily habit', 'A narrow reward-comprehension opportunity after bill payment, with corrected per-cycle arithmetic and voluntary, profitable repeat value as the outcome.', 'product-concept', false),
    ('notion', 'Contextual AI in a workspace: value, trust, and cost of completing a task', 'A strategy and evaluation essay comparing manual retrieval, keyword search, and contextual AI while accounting for permissions, source quality, correction, latency, and cost.', 'strategy-essay', false),
    ('jpmc-india', 'Project Uday: evaluating a hypothetical Chase retail expansion in India', 'An independent market-entry concept comparing partner-led learning, a narrower proposition, a full-bank path, and deferral under explicit regulatory and unit-economic uncertainty.', 'strategy-essay', false)
)
UPDATE public.case_studies AS case_studies
SET title = updates.title,
    description = updates.description,
    category = updates.category,
    featured = updates.featured
FROM updates
WHERE case_studies.slug = updates.slug;

COMMIT;

-- Five new slugs are intentionally not inserted by this migration. The live
-- schema, required fields/defaults, unique slug constraint, publication state,
-- and exact attachment fields could not be inspected in this session. Use the
-- preflight output and a separately reviewed insert/upsert after confirming
-- those details; do not guess or overwrite an existing admin edit.
