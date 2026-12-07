-- NOG NIET UITGEVOERD. Alleen draaien na akkoord van Martin (wijzigt de live database, wel alleen nieuwe lege kolommen).
-- Tot die tijd staan de Nederlandse project- en fototeksten in src/content/db-nl.json; de build leest die al.
-- Nederlandse versie van de site (/nl). Alleen nieuwe, lege kolommen: bestaande gegevens veranderen niet.
-- Leeg = de Nederlandse pagina maakt zelf een nette standaardtekst (projecten) of een beschrijving uit event, plaats en jaar (foto's).
alter table public.projects add column if not exists summary_nl text;   -- korte samenvatting op /nl/projecten/<slug>
alter table public.projects add column if not exists faq_nl jsonb;      -- [{"q": "...", "a": "..."}], zoals faq
alter table public.photos   add column if not exists alt_nl text;       -- Nederlandse alt-tekst
notify pgrst, 'reload schema';
