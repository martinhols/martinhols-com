-- Uitgevoerd op 2026-12-07 (akkoord Martin). Daarna gevuld met de teksten uit src/content/db-nl.json.
-- De admin heeft nu velden voor de Nederlandse samenvatting en alt-tekst. Een waarde in de database gaat voor; db-nl.json is alleen nog terugval.
-- Nederlandse versie van de site (/nl). Alleen nieuwe, lege kolommen: bestaande gegevens veranderen niet.
-- Leeg = de Nederlandse pagina maakt zelf een nette standaardtekst (projecten) of een beschrijving uit event, plaats en jaar (foto's).
alter table public.projects add column if not exists summary_nl text;   -- korte samenvatting op /nl/projecten/<slug>
alter table public.projects add column if not exists faq_nl jsonb;      -- [{"q": "...", "a": "..."}], zoals faq
alter table public.photos   add column if not exists alt_nl text;       -- Nederlandse alt-tekst
notify pgrst, 'reload schema';
