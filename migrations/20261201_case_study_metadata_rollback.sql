-- Rollback for 20261201_case_study_metadata.sql.
-- The backup snapshot is captured when the forward migration is applied.
-- This rollback only restores rows whose current metadata still matches the
-- forward migration values. It aborts rather than overwriting a later edit.

BEGIN;

DO $$
DECLARE
  missing_columns text;
  unique_slug_index boolean;
  restored_rows integer;
BEGIN
  IF to_regclass('public.case_studies') IS NULL
     OR to_regclass('public.case_study_metadata_backup_20261201') IS NULL THEN
    RAISE EXCEPTION 'Case-study table or migration snapshot is missing; rollback stopped.';
  END IF;

  SELECT string_agg(required.column_name, ', ')
  INTO missing_columns
  FROM (VALUES ('slug'), ('title'), ('description'), ('category'), ('featured')) AS required(column_name)
  WHERE NOT EXISTS (
    SELECT 1 FROM information_schema.columns AS existing
    WHERE existing.table_schema = 'public'
      AND existing.table_name = 'case_studies'
      AND existing.column_name = required.column_name
  );
  IF missing_columns IS NOT NULL THEN
    RAISE EXCEPTION 'Required rollback columns are missing: %.', missing_columns;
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
    RAISE EXCEPTION 'Unique slug index no longer verifies; rollback stopped.';
  END IF;

  PERFORM 1
  FROM public.case_studies AS case_studies
  JOIN public.case_study_metadata_backup_20261201 AS backup
    ON backup.slug = case_studies.slug
  FOR UPDATE OF case_studies;
END $$;

CREATE TEMP TABLE rollback_result ON COMMIT DROP AS
WITH expected_current(slug, title, description, category, featured) AS (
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
), restored AS (
UPDATE public.case_studies AS case_studies
SET title = (backup.prior_values ->> 'title'),
    description = (backup.prior_values ->> 'description'),
    category = (backup.prior_values ->> 'category'),
    featured = (backup.prior_values ->> 'featured')::boolean
FROM public.case_study_metadata_backup_20261201 AS backup
JOIN expected_current AS expected ON expected.slug = backup.slug
WHERE case_studies.slug = backup.slug
  AND case_studies.title = expected.title
  AND case_studies.description = expected.description
  AND case_studies.category = expected.category
  AND case_studies.featured = expected.featured
RETURNING case_studies.slug
)
SELECT slug FROM restored;

DO $$
DECLARE
  restored_rows integer;
BEGIN
  SELECT COUNT(*) INTO restored_rows FROM rollback_result;
  IF restored_rows <> 17 THEN
    RAISE EXCEPTION 'Expected to restore 17 rows; restored %. Later edits or missing backups may exist. Transaction rolled back.', restored_rows;
  END IF;
END $$;

COMMIT;
