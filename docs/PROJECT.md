# Polam Cinema — ENT600 Pitching & Demo Project

## 1. Course & Pitching Context
- **Course:** ENT600 — Technology Entrepreneurship (Group Pitching — 10%)
- **Lecturer:** Ms. Nur Amirah Abd Maskadiron
- **Pitching Date:** 9 December 2026 (**5 minutes max**, 7 slides)
- **NPD Report Submission Date:** 23 December 2026
- **Programme & Group:** *(Pending confirmation from user — required by `ENT600_2a.NPD PITCHING_GUIDELINES.docx`)*
- **GitHub Repo:** `https://github.com/cs-mirakim/polamcinema-pitching-slide`
- **Live Prototype URL:** `https://wondrous-torte-9b49ea.netlify.app/#/`

## 2. Group Members & Portraits (`assets/team/`)
1. **Muhammad Amir Hakim Bin Noorzah** (`2025159215`) — `assets/team/amir-hakim.jpeg`
2. **Muhammad Amir Azib Bin Masri** (`2025101653`) — `assets/team/amir-azib.jpeg`
3. **Muhammad Daniel Farhan Bin Ahmad Yunus** (`2025119525`) — `assets/team/daniel-farhan.jpeg`
4. **Eqhlas Fiddeen Bin Eddie Fuad** (`2025137227`) — `assets/team/eqhlas-fiddeen.jpeg`
5. **Muhammad Afif Akmal Bin Nasruddin** (`2025395601`) — `assets/team/afif-akmal.jpeg` *(temporary copy of Eqhlas until Afif's photo is provided)*

## 3. Product Positioning & Business Model
- **Product Name:** Polam Cinema
- **Concept:** A **third-party cinema ticket booking platform** (similar to **Agoda** or **Trivago**, but for cinema tickets).
- **Important Distinction:** Polam Cinema is **not a physical cinema** and does not own cinema buildings. Users browse, compare, preview seats, and book tickets on Polam, then watch the movie at a **partner cinema**.
- **NPD Classification:** **Incremental NPD** — online ticket booking already exists; Polam improves the pre-payment experience with three key features.
- **Note on Prototype Demo:** The live Netlify prototype uses *"Polam Cinema Pavilion Bukit Jalil"* (`IMAX Hall 1`, `Hall 3`) as a simulated showcase environment. Partner cinemas will connect via API once partnered.
- **Survey Status:** No survey data collected yet (Slide 2 uses 3 clear problem cards without invented statistics).

## 4. Core Features (Verified from Live Prototype)
1. **Ads & Trailers Time ("Know when it really starts"):** Exact pre-show duration and true movie start/end time (`Ads & trailers 15 min — film starts 4:55 PM · ends 7:03 PM`).
2. **Live Crowd Meter ("Pick a quieter session"):** Real-time session occupancy bar & live booking pulse (`75 / 228 booked · Quiet session`, `120 / 228 booked · Filling up`, `+1 just booked`).
3. **3D Seat View ("See the view first"):** Interactive Three.js auditorium preview from any selected seat (`I8` — `14.7 m` distance, `72°` screen width, `11°` look-up angle, 2D hall minimap with viewing-angle cone, and *Show audience* toggle).
