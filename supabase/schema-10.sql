-- Eigen fotokeuze per landingspagina (admin-tabblad "Page photos"): lijst van photos.id in volgorde. Leeg = automatische selectie uit het portfolio.
alter table public.seo_pages add column if not exists gallery_ids text[];
notify pgrst, 'reload schema';
