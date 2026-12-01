-- READ-ONLY PREFLIGHT for the portfolio case-study metadata update.
-- Supabase schema inspection failed in this session. Run these queries only after
-- confirming the connected target is the intended isolated database. Do not run
-- the content migration against production without a separate approval.

-- 1) Confirm the target relation exists.
SELECT to_regclass('public.case_studies') AS case_studies_relation;

-- 2) Inspect column names, types, nullability, and defaults before relying on any field.
SELECT column_name, data_type, is_nullable, column_default, is_identity
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'case_studies'
ORDER BY ordinal_position;

-- 3) Confirm whether slug has a non-partial unique constraint/index.
SELECT
  index_class.relname AS index_name,
  index_info.indisprimary AS is_primary,
  index_info.indisunique AS is_unique,
  index_info.indisvalid AS is_valid,
  pg_get_indexdef(index_info.indexrelid) AS index_definition
FROM pg_index AS index_info
JOIN pg_class AS table_class ON table_class.oid = index_info.indrelid
JOIN pg_namespace AS table_schema ON table_schema.oid = table_class.relnamespace
JOIN pg_class AS index_class ON index_class.oid = index_info.indexrelid
WHERE table_schema.nspname = 'public'
  AND table_class.relname = 'case_studies'
ORDER BY index_class.relname;

-- 4) Review policies without changing them.
SELECT policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename = 'case_studies'
ORDER BY policyname;

-- 5) After confirming the table exists, inspect only the targeted metadata fields.
-- JSON projection is used so an absent optional field returns NULL rather than
-- exposing unrelated columns or requiring a SELECT *.
WITH target_slugs(slug) AS (
  VALUES
    ('zepto'), ('amazon-prime'), ('sprintup'), ('electronic-soundbook'),
    ('design-system-evolution'), ('product-strategy-deep-dive'), ('instamart-pickup'),
    ('the-hindu'), ('swiggy'), ('netflix'), ('harley-davidson'), ('yeezy'),
    ('figma'), ('chase'), ('cred'), ('notion'), ('jpmc-india'),
    ('email-lookup-confidence'), ('sprintup-postmortem'), ('agar-unit-economics'),
    ('csv-import-activation'), ('interview-simulator-retention')
)
SELECT
  target_slugs.slug AS expected_slug,
  COUNT(to_jsonb(case_studies)) AS matching_rows,
  MIN(to_jsonb(case_studies) ->> 'id') AS stable_id_sample,
  MIN(to_jsonb(case_studies) ->> 'title') AS current_title,
  MIN(to_jsonb(case_studies) ->> 'category') AS current_category,
  MIN(to_jsonb(case_studies) ->> 'featured') AS current_featured,
  MIN(to_jsonb(case_studies) ->> 'updated_at') AS current_updated_at
FROM target_slugs
LEFT JOIN public.case_studies AS case_studies
  ON to_jsonb(case_studies) ->> 'slug' = target_slugs.slug
GROUP BY target_slugs.slug
ORDER BY target_slugs.slug;

-- Copy this read-only fingerprint into the guarded migration only after you
-- have reviewed every targeted row and confirmed no newer admin edits should be kept.
SELECT md5(string_agg(
  concat_ws(chr(31),
    coalesce(to_jsonb(case_studies) ->> 'slug', '<null>'),
    coalesce(to_jsonb(case_studies) ->> 'title', '<null>'),
    coalesce(to_jsonb(case_studies) ->> 'description', '<null>'),
    coalesce(to_jsonb(case_studies) ->> 'category', '<null>'),
    coalesce(to_jsonb(case_studies) ->> 'featured', '<null>'),
    coalesce(to_jsonb(case_studies) ->> 'updated_at', '<null>')
  ), chr(10) ORDER BY to_jsonb(case_studies) ->> 'slug'
)) AS reviewed_original_metadata_fingerprint
FROM public.case_studies AS case_studies
WHERE to_jsonb(case_studies) ->> 'slug' = ANY (ARRAY[
  'zepto', 'amazon-prime', 'sprintup', 'electronic-soundbook',
  'design-system-evolution', 'product-strategy-deep-dive', 'instamart-pickup',
  'the-hindu', 'swiggy', 'netflix', 'harley-davidson', 'yeezy', 'figma',
  'chase', 'cred', 'notion', 'jpmc-india'
]::text[]);

-- Stop if an existing slug has multiple rows, or if new slugs already exist and
-- need an explicit conflict review. The write migration updates only the 17
-- original rows; it intentionally does not insert the five new rows until the
-- required insert columns/defaults and slug uniqueness are verified.
