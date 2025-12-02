# CCD Viewer AI – Roadmap

## Week 1 – Setup & Patients

- [ ] Supabase project created
- [ ] Supabase env vars added to `.env.local`
- [ ] Auth (signup/login/logout) wired via Supabase
- [ ] `/dashboard` page after login
- [ ] `patients` table in Supabase
- [ ] Add-patient form (name, MRN, DOB)
- [ ] List patients for logged-in user

## Week 2 – Documents & Upload

- [ ] `documents` table in Supabase
- [ ] Upload CCD JSON for a patient
- [ ] List documents per patient
- [ ] Basic CCD detail page (raw JSON view at first)

## Week 3 – CCD UI

- [ ] Parse CCD JSON into sections (problems, meds, allergies, encounters)
- [ ] Components for each section
- [ ] Clean clinical-style UI

## Week 4 – AI Layer (v1)

- [ ] API route for patient-friendly summary
- [ ] API route for clinician summary
- [ ] Show summaries in the UI with loading/error states