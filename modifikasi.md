# Agent Prompt & Project Audit
## Company Profile Website — kartika-bhaita-company-profile

> Berdasarkan PRD v1.0 + Design Brief v1.0  
> Stack: Next.js 16 + Payload CMS 3.88 + PostgreSQL + Tailwind CSS v4  
> Versi: 1.0 | September 2026

---

## Ringkasan Kondisi Project

| Atribut | Detail |
|---|---|
| Stack | Next.js 16 + Payload CMS 3.88 + PostgreSQL + Tailwind CSS v4 |
| Storage | @payloadcms/storage-s3 (Cloudflare R2 compatible) |
| Bahasa | Indonesia saja — EN belum diimplementasi |
| Status | v1.3.1 — sudah bisa run, belum sesuai PRD & Design Brief |
| Missing Collections | Awards (Penghargaan), TeamMembers (Struktur Org) |
| Missing Pages | /about, /certifications, /awards, /about/structure |
| Design Token Gap | Warna aktual: #0b2f9f → harus #5BA4CF |
| Font Gap | Plus Jakarta Sans → harus Barlow |
| Form Kontak | Sudah tidak ada ✓ (sesuai keputusan PRD update) |
| Multi-bahasa EN | Belum ada — harus ditambahkan |

---

## Bagian 1 — Audit: Ada vs Harus Ada

### 1.1 Collections (Payload CMS)

| Collection | Status | Gap / Catatan |
|---|---|---|
| Projects | ✓ Ada — lengkap | title, slug, summary, description, category, location, completionYear, thumbnail, heroImage, gallery, featured, sortOrder, seo. SESUAI PRD. |
| ProjectCategories | ✓ Ada | name, slug, sortOrder. SESUAI. |
| Services | ✓ Ada | Ada field utama. Tidak ada field EN (title_en, summary_en, body_en). PERLU ditambah untuk bilingual. |
| Certifications | ✓ Ada | name, issuer, certificateNumber, issuedAt, expiresAt, image, document, verificationUrl, active, sortOrder. SESUAI. Belum ada field EN. |
| Clients | ✓ Ada — tidak di PRD | Bisa dipertahankan (tidak merugikan) atau disembunyikan dari nav. |
| Media | ✓ Ada | Storage via R2/S3 sudah benar. Lebih baik dari Cloudinary. |
| Documents | ✓ Ada | Untuk PDF. SESUAI. |
| Admins | ✓ Ada | Role admin sudah ada. SESUAI. |
| **Awards (Penghargaan)** | ✗ BELUM ADA | PRD wajibkan: name, year, givenBy, photo, description, order. **Harus dibuat.** |
| **TeamMembers (Struktur)** | ✗ BELUM ADA | PRD wajibkan: name, position, photo, order, level. **Harus dibuat.** |

### 1.2 Globals (Payload CMS)

| Global | Status | Gap |
|---|---|---|
| Company | ✓ Ada — lebih lengkap dari PRD | name, shortName, legalName, address, email, phone, whatsapp, logo, socialLinks, workingHours, companyProfile PDF. SESUAI + lebih. |
| Homepage | ✓ Ada | hero, statistics, about, contact. SESUAI PRD. Tidak ada field EN. |
| SeoDefaults | ✓ Ada | SESUAI. |
| **About (Profil, Visi-Misi)** | ✗ BELUM ADA | PRD butuh Global khusus untuk: profil perusahaan, visi, misi. Saat ini hanya about.body di Homepage global. |

### 1.3 Halaman Frontend (Next.js)

| Route | Status | Gap / Catatan |
|---|---|---|
| / (Homepage) | ✓ Ada | hero, statistics, about, services, projects, certifications, clients. SESUAI PRD. Perlu update warna & font. |
| /services | ✓ Ada | SESUAI. |
| /services/[slug] | ✓ Ada | SESUAI. |
| /projects | ✓ Ada | Daftar proyek + filter kategori. SESUAI PRD. |
| /projects/[slug] | ✓ Ada | Detail proyek + galeri. SESUAI. |
| /contact | ✓ Ada — sudah benar | Email, telepon, alamat, WhatsApp. Tidak ada form. SESUAI keputusan PRD update. |
| **/about** | ✗ BELUM ADA | PRD: halaman profil perusahaan + visi-misi. **Harus dibuat.** |
| **/about/structure** | ✗ BELUM ADA | PRD: struktur organisasi. Butuh collection TeamMembers dulu. |
| **/certifications** | ✗ BELUM ADA | PRD: halaman khusus sertifikasi. Saat ini hanya section di homepage. |
| **/awards** | ✗ BELUM ADA | PRD: halaman penghargaan. Butuh collection Awards dulu. |
| 404 page | ✓ Ada | SESUAI. |
| **Multi-bahasa /en/...** | ✗ BELUM ADA | PRD MVP wajib bilingual. Belum ada implementasi i18n. |

### 1.4 Navbar & Navigasi

| Elemen | Status | Gap |
|---|---|---|
| Struktur navbar | ✓ Ada | Header komponen ada, items hardcoded di content.ts. Berfungsi. |
| **Dropdown "Tentang"** | ✗ BELUM ADA | PRD: dropdown dengan 5 sub-item. Saat ini hanya link #about. |
| **Toggle bahasa ID/EN** | ✗ BELUM ADA | PRD MVP wajib. Belum ada. |
| Mobile hamburger | ✓ Ada | Drawer mobile sudah ada. SESUAI. |
| Sticky scroll behavior | ✓ Ada | scrolled state sudah ada. SESUAI. |

### 1.5 Design Tokens & Visual

| Elemen | Saat Ini | Target Design Brief | Tindakan |
|---|---|---|---|
| Warna Primary | #0b2f9f (Pertamina Blue) | #5BA4CF (biru muda perusahaan) | **UBAH** |
| Warna Heading | #0f172a (slate-900) | #1B4F72 (brand-deep) | **UBAH** |
| Accent/CTA | #e11d48 (merah) | #D4890A (amber konstruksi) | **UBAH** |
| Font Utama | Plus Jakarta Sans | Barlow | **GANTI** |
| Border Radius | --radius-sm: 9999px (pill!) | max 16px | **UBAH** |
| Card Proyek | Ada ProjectCard | Tambah hover scale, badge amber | **UPDATE** |

---

## Bagian 2 — Ringkasan Perubahan yang Diperlukan

Diurutkan berdasarkan prioritas MVP. Semua item P0 harus selesai sebelum go-live.

| # | Perubahan | Prioritas | Dampak |
|---|---|---|---|
| C-01 | Buat collection Awards | P0 | Halaman /awards tidak bisa dibuat tanpa ini |
| C-02 | Buat collection TeamMembers | P0 | Halaman /about/structure butuh ini |
| C-03 | Buat Global About (visi, misi, profil panjang) | P0 | Halaman /about butuh data CMS |
| C-04 | Tambah field bilingual (_en) di Services, Certifications, Awards, TeamMembers, Homepage Global | P0 | Multi-bahasa tidak bisa jalan tanpa field EN |
| C-05 | Buat halaman /about | P0 | Wajib PRD |
| C-06 | Buat halaman /about/structure | P0 | Wajib PRD |
| C-07 | Buat halaman /certifications (dedicated, dengan filter) | P0 | Wajib PRD |
| C-08 | Buat halaman /awards | P0 | Wajib PRD |
| C-09 | Update navbar: dropdown "Tentang" + 5 sub-link | P0 | Arsitektur navigasi PRD |
| C-10 | Implementasi multi-bahasa ID/EN (next-intl) | P0 | Wajib PRD MVP |
| C-11 | Update Design Tokens CSS: warna, font, radius, accent | P0 | Design Brief |
| C-12 | Form kontak dihapus | P0 ✓ done | Sudah sesuai — tidak ada aksi |
| C-13 | Empty states per screen kunci | P1 | UX |
| C-14 | SEO meta per halaman baru | P1 | SEO dasar PRD |
| C-15 | .gitignore yang benar (fix 600MB zip) | P0 | Ukuran zip |

---

## Bagian 3 — Prompt untuk Agent Code

> Jalankan **berurutan Task 1 → Task 7**.  
> Setiap task harus selesai dan `npm run build` berhasil sebelum lanjut ke task berikutnya.

---

### TASK 1 — Bersihkan Project & Perbaiki .gitignore

```
You are working on a Next.js 16 + Payload CMS 3 project.
Project root: kartika-bhaita-company-profile-main/

TASK: Fix .gitignore so node_modules and build artifacts
are never committed or zipped.

1. Create/update .gitignore in project root with:
   node_modules/
   .next/
   .env
   .env.local
   *.log
   .DS_Store
   dist/
   out/

2. Verify .gitignore is correct by running:
   git check-ignore node_modules package.json
   (node_modules should be listed, package.json should not)

3. Do NOT delete node_modules — only ensure it is ignored.
4. Do not modify any source files.

Done when: .gitignore exists with all entries above,
git check-ignore confirms node_modules is excluded.
```

---

### TASK 2 — Buat Collections Baru: Awards + TeamMembers

> Setelah task ini selesai, jalankan:
> `npm run generate:types && npm run payload migrate:create`

```
You are working on a Next.js 16 + Payload CMS 3 project.
Stack: Payload CMS 3.88, TypeScript, PostgreSQL.
Follow the same patterns as existing collections in
src/collections/ (access, hooks, versions, labels).

=== CREATE FILE: src/collections/Awards.ts ===
Collection slug: "awards"
Admin group: "Kredibilitas"
useAsTitle: "name"
defaultColumns: ["name", "year", "givenBy", "_status"]

Fields (follow existing collection patterns):
- name (text, required) — label: "Nama penghargaan"
- name_en (text) — label: "Nama penghargaan (EN)"
- year (number, required, min:1900, max:2200) — label: "Tahun"
- givenBy (text) — label: "Pemberi penghargaan"
- givenBy_en (text) — label: "Pemberi penghargaan (EN)"
- description (textarea) — label: "Keterangan singkat"
- description_en (textarea) — label: "Keterangan singkat (EN)"
- photo (upload, relationTo: media) — label: "Foto/logo penghargaan"
- sortOrder (number, default:0, index:true)

Access: adminOnly for create/update/delete,
        publicReadPublished for read.
Hooks: revalidateCollectionAfterChange,
       revalidateCollectionAfterDelete.
Versions: collectionPublishingVersions.

=== CREATE FILE: src/collections/TeamMembers.ts ===
Collection slug: "team-members"
Admin group: "Perusahaan"
useAsTitle: "name"
defaultColumns: ["name", "position", "level", "sortOrder"]

Fields:
- name (text, required) — label: "Nama lengkap"
- position (text, required) — label: "Jabatan (ID)"
- position_en (text) — label: "Jabatan (EN)"
- level (number, min:1, max:5, default:1)
  label: "Level hierarki"
  description: "1=Direksi, 2=Manajer, 3=Supervisor, dst"
- photo (upload, relationTo: media) — label: "Foto (opsional)"
- sortOrder (number, default:0, index:true)

Access, hooks, versions: same as Awards above.

=== UPDATE FILE: src/payload.config.ts ===
Import and add Awards and TeamMembers to the
collections array. Keep all existing collections.

After creating files, run:
  npm run generate:types
  npm run payload migrate:create

Done when: TypeScript compiles without errors,
both collections appear in Payload admin panel.
```

---

### TASK 3 — Buat Global About + Tambah Field EN

```
You are working on a Next.js 16 + Payload CMS 3 project.

=== CREATE FILE: src/globals/About.ts ===
Global slug: "about"
Admin group: "Konten"
label: "Tentang Perusahaan"

Fields:
GROUP "profile" — label: "Profil Perusahaan":
  - eyebrow (text) — label: "Label kecil (ID)"
  - eyebrow_en (text) — label: "Label kecil (EN)"
  - title (textarea, required) — label: "Judul (ID)"
  - title_en (textarea) — label: "Judul (EN)"
  - body (textarea) — label: "Deskripsi panjang (ID)"
  - body_en (textarea) — label: "Deskripsi panjang (EN)"
  - image (upload, relationTo: media)
  - establishedYear (number, min:1900, max:2200)
    label: "Tahun berdiri"

GROUP "vision" — label: "Visi & Misi":
  - vision (textarea) — label: "Visi (ID)"
  - vision_en (textarea) — label: "Visi (EN)"
  - mission (textarea) — label: "Misi (ID)"
  - mission_en (textarea) — label: "Misi (EN)"
  - values_id (textarea)
    label: "Nilai perusahaan (ID)"
    description: "Pisahkan dengan baris baru"
  - values_en (textarea) — label: "Nilai perusahaan (EN)"

Access: publicReadPublished for read, adminOnly for update.
Hooks: revalidateGlobalAfterChange.
Versions: globalPublishingVersions.
Follow exact same pattern as src/globals/Homepage.ts.

=== UPDATE: src/payload.config.ts ===
Import About and add to globals array.

=== UPDATE: src/lib/types.ts ===
Add type AboutContent with all fields from global above.

=== UPDATE: src/lib/content.ts ===
1. Add mapAbout() function similar to mapHome()
2. Add about to loadSiteContent() Promise.all()
3. Add about to SiteContent type and return object

Run: npm run generate:types

Done when: TypeScript compiles, About global
appears in Payload admin under "Konten" group.
```

---

### TASK 4 — Buat Halaman Frontend Baru

> Membuat 4 halaman baru: /about, /about/structure, /certifications, /awards.  
> Ikuti pattern yang sudah ada di `src/app/(site)/services/page.tsx` dan `projects/page.tsx`.

```
You are working on a Next.js 16 + Payload CMS 3 project.
Read existing pages at src/app/(site)/ to understand patterns
(getSiteContent, PageIntro, SectionHeading, ResponsiveImage, etc).
Follow exact same component and import patterns.
export const revalidate = 300 on all new pages.

=== CREATE: src/app/(site)/about/page.tsx ===
Route: /about
Data: content.about.profile (from getSiteContent())
Sections (top to bottom):
1. PageIntro — title, eyebrow, description from about.profile
2. Section "Profil Perusahaan":
   - If about.profile.image: show ResponsiveImage left side
   - Right side: title, body text, establishedYear display
   - Layout: two-column grid on desktop, stacked on mobile
3. Section "Visi & Misi":
   - Two cards side by side: Visi card + Misi card
   - Each card: heading + text from about.vision.vision / .mission
4. Section "Nilai Perusahaan" (if values_id is filled):
   - Split by newline into list items
Empty state: if no about content, show friendly placeholder.
Metadata: generateMetadata() with canonical /about

=== CREATE: src/app/(site)/about/structure/page.tsx ===
Route: /about/structure
Data: fetch team-members collection from Payload directly
      (add getTeamMembers() in src/lib/content.ts)
Sections:
1. PageIntro — "Struktur Organisasi"
2. Grid of team member cards:
   - Card: photo (if any, use ResponsiveImage), name (bold), position
   - Group by level: level 1 = Direksi shown first, full width
     level 2 = row of cards, level 3 = smaller cards
   - Sort by sortOrder ASC
Empty state: "Struktur organisasi sedang disiapkan."

=== CREATE: src/app/(site)/certifications/page.tsx ===
Route: /certifications
Data: content.certifications from getSiteContent()
Sections:
1. PageIntro — "Sertifikasi & Kualifikasi"
2. Filter bar: "Semua" button (only, no categories yet)
3. Grid of certification cards (2 cols tablet, 3 cols desktop):
   - Thumbnail/logo image (if any), name, issuer,
     certificateNumber, expiresAt (formatted DD/MM/YYYY)
   - Status badge: future date = green "Aktif",
     past date = red "Kadaluarsa", no date = gray "—"
   - Link "Lihat Dokumen" if document.url exists
   - Link "Verifikasi" if verificationUrl exists
4. CTA section at bottom: phone + email from content.company
Empty state: "Sertifikasi sedang disiapkan."

=== CREATE: src/app/(site)/awards/page.tsx ===
Route: /awards
Data: fetch awards collection (add getAwards() to content.ts)
Sections:
1. PageIntro — "Penghargaan"
2. Grid of award cards sorted by year DESC:
   - Photo/logo, name, year (large), givenBy, description
3. Empty state: "Penghargaan sedang disiapkan."

For getTeamMembers() and getAwards() in content.ts:
Follow same pattern as getSiteContent() — use getPayloadClient(),
sort by sortOrder, filter published only, wrap in cache().

Done when: all 4 routes render without errors,
empty states show when no CMS data exists.
```

---

### TASK 5 — Update Navbar: Dropdown "Tentang"

```
You are working on a Next.js 16 project.
File to update: src/components/Header.tsx
File to update: src/lib/content.ts (getNavigationContent)

TASK: Replace the flat "Tentang" nav link with a
dropdown menu that shows 5 sub-pages.

=== UPDATE: src/lib/content.ts ===
In getNavigationContent(), change the navigation items array:

OLD: { label: "Tentang", url: "#about", newTab: false }

NEW structure — add children to NavigationContent items type:
{
  label: "Tentang",
  url: "/about",
  newTab: false,
  children: [
    { label: "Profil Perusahaan", url: "/about" },
    { label: "Visi & Misi", url: "/about#vision" },
    { label: "Struktur Organisasi", url: "/about/structure" },
    { label: "Sertifikasi", url: "/certifications" },
    { label: "Penghargaan", url: "/awards" }
  ]
}

Keep other items: Layanan → /services, Proyek → /projects,
Kontak → /contact

=== UPDATE: src/lib/types.ts ===
Add optional children field to NavigationContent items:
children?: Array<{ label: string; url: string }>

=== UPDATE: src/components/Header.tsx ===
For desktop nav:
- If item has children: render a <div> with hover state
- Trigger: <button> showing parent label + chevron icon (lucide-react)
- Dropdown panel: appears on hover/focus, shows child links
- Uses shadow, white background, border-radius 8px
- Close on Escape key (already handled in component)
- ARIA: aria-expanded, aria-haspopup="menu" on trigger,
  role="menu" on dropdown, aria-current="page" on active link

For mobile nav (drawer):
- Show parent label, then sub-items indented below it
- No dropdown — flat list with sub-items visually indented
- tabIndex={open ? 0 : -1} on all items (already handled)

Do not break existing header functionality.
Preserve scrolled/transparent state logic.

Done when: dropdown shows on desktop hover/focus,
mobile shows flat indented list, all 5 sub-links work.
```

---

### TASK 6 — Update Design Tokens (Warna + Font)

> Jangan hapus CSS yang ada. Hanya update nilai token.  
> Test di browser setelah setiap perubahan.

```
You are working on a Next.js 16 + Tailwind CSS v4 project.
File: src/app/(site)/styles.css

TASK: Update design tokens to match the Design Brief.
DO NOT rewrite the file — only update specific token values.

=== COLOR TOKEN UPDATES ===
Find and replace these CSS custom property values:

--primary: #0b2f9f          →  --primary: #5BA4CF
--primary-deep: #082273     →  --primary-deep: #1B4F72
--primary-light: #eff6ff    →  --primary-light: #D6EAF8
--primary-subtle: #dbeafe   →  --primary-subtle: #EBF5FB
--accent-red: #e11d48       →  remove this line entirely

ADD these new tokens after --primary-subtle:
--accent: #D4890A;          /* CTA button, badge unggulan */
--accent-light: #FEF9E7;    /* accent surface */
--color-steel: #2C3E50;     /* body text */
--color-concrete: #7F8C8D;  /* secondary text */
--color-gravel: #BDC3C7;    /* border, divider */
--color-limestone: #F2F3F4; /* card surface */

UPDATE Tailwind @theme block:
--color-primary: #5BA4CF    (was #0b2f9f)
--color-ring: #5BA4CF       (was #0b2f9f)

=== BORDER RADIUS UPDATES ===
Find: --radius-sm: 9999px
Replace with: --radius-sm: 8px

Find: --rounded-sm: 9999px
Replace with: --rounded-sm: 8px

Keep: --rounded-pill: 9999px  (for badges only)

=== FONT UPDATE ===
In: src/app/(site)/layout.tsx (or wherever fonts are imported)

Replace Google Fonts import with Barlow:
https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:wght@700&display=swap

Update CSS variables:
--font-display: "Barlow", system-ui, sans-serif;
--font-body: "Barlow", system-ui, sans-serif;

=== BUTTON: CTA color update ===
Find .button--primary CSS rule.
Change background to: var(--accent)    /* #D4890A */
Change color to: #2C3E50               /* dark text, not white */
(Reason: white text on #D4890A fails WCAG AA contrast — 2.8:1)

Done when: npm run dev shows updated colors,
no TypeScript/build errors.
```

---

### TASK 7 — Implementasi Multi-bahasa ID/EN

> Task paling kompleks. Estimasi 6–8 jam.  
> Selesaikan Task 3 & 4 dulu sebelum Task 7.

```
You are working on a Next.js 16 + Payload CMS 3 project.
TASK: Implement bilingual support (ID + EN) using next-intl.

=== STEP 1: Install next-intl ===
npm install next-intl

=== STEP 2: Create message files ===
CREATE: messages/id.json
CREATE: messages/en.json

Both files must contain translations for ALL UI strings
currently in src/lib/messages.ts.
Example structure:
{
  "common": {
    "viewAll": "Lihat Semua",    // id.json
    "viewAll": "View All",       // en.json
    "downloadProfile": "Unduh Profil Perusahaan",
    ...
  },
  "home": { ... },
  "contact": { ... }
}

Translate ALL keys from src/lib/messages.ts into both files.

=== STEP 3: Configure next-intl ===
CREATE: src/i18n/routing.ts
Content:
import {defineRouting} from 'next-intl/routing';
export const routing = defineRouting({
  locales: ['id', 'en'],
  defaultLocale: 'id'
});

CREATE: src/i18n/request.ts
Follow next-intl App Router setup guide exactly.

UPDATE: next.config.js/ts
Add next-intl plugin as per their documentation.

=== STEP 4: Move pages to [locale] route group ===
Move src/app/(site)/ pages into
src/app/(site)/[locale]/ route group.
Keep (payload) routes UNCHANGED.
Keep api/ routes UNCHANGED.

=== STEP 5: Add language toggle to Header ===
In src/components/Header.tsx:
- Add LanguageToggle: renders "ID | EN" text
- Clicking toggles between locales, preserving current path
  (use useRouter + usePathname from next-intl)
- Store preference in localStorage key "preferred-locale"
- Desktop: right side of navbar, after nav links
- Mobile: bottom of drawer, above close area

=== STEP 6: Use CMS _en fields ===
In src/lib/content.ts, update all map functions
(mapService, mapProject, mapAbout, etc.) to accept
a locale parameter ('id' | 'en') and return either
ID or EN field values based on locale.
Fallback rule: if EN field is empty string or undefined,
return ID value instead — never return empty string.

NOTE: Complete Steps 1–5 first. Test each step.
Step 6 requires all _en fields from Task 3 to exist.

Done when: /en/* routes work, toggle switches language,
localStorage preserves choice across page navigation,
empty EN fields fall back to ID content.
```

---

## Bagian 4 — Urutan Eksekusi & Checklist Go-Live

### Urutan Pengerjaan

| Urutan | Task | Estimasi | Dependency |
|---|---|---|---|
| 1 | Bersihkan .gitignore + zip ulang | 30 menit | — |
| 2 | Buat Awards + TeamMembers collections | 2 jam | Task 1 |
| 3 | Buat Global About + tambah field EN | 2 jam | Task 2 |
| 4 | Buat 4 halaman baru frontend | 4 jam | Task 3 |
| 5 | Update navbar dropdown "Tentang" | 2 jam | Task 4 |
| 6 | Update design tokens (warna + font) | 2 jam | Task 5 |
| 7 | Implementasi multi-bahasa ID/EN | 6–8 jam | Task 3, 4, 6 |

**Total estimasi: 18–22 jam development**

### Checklist Go-Live

| # | Item | Cara Verifikasi |
|---|---|---|
| L-01 | Semua 4 halaman baru live | Buka /about, /about/structure, /certifications, /awards |
| L-02 | Navbar dropdown "Tentang" berfungsi | Hover/tap di desktop + mobile |
| L-03 | Toggle bahasa ID/EN berfungsi | Klik toggle, navigate ke halaman lain |
| L-04 | Semua konten EN tampil | Isi data EN di CMS, verifikasi di frontend |
| L-05 | Warna brand #5BA4CF dan accent amber terlihat | Visual check di homepage + CTA |
| L-06 | Font Barlow loaded | DevTools → Network → filter font |
| L-07 | Zero broken links | `npx broken-link-checker http://localhost:3000` |
| L-08 | CMS admin bisa tambah Awards dan TeamMembers | Login ke /admin, buat entry baru |
| L-09 | node_modules tidak ikut di zip/commit | `git status` — node_modules tidak muncul |
| L-10 | Build production berhasil | `npm run build` — no errors |

---

## Appendix — Apa yang TIDAK Perlu Diubah

Item berikut sudah benar dan tidak perlu disentuh:

- ✓ Struktur Payload CMS — collections, access control, hooks, versions sudah mengikuti best practice
- ✓ Storage R2/S3 sudah terkonfigurasi — lebih baik dari Cloudinary untuk setup ini
- ✓ Halaman /contact sudah benar — tidak ada form, hanya info kontak. SESUAI keputusan PRD
- ✓ WhatsApp button sudah ada dan bisa dimatikan lewat CMS — pertahankan
- ✓ SEO fields sudah ada di Projects dan Services — pertahankan
- ✓ Pattern getSiteContent() dengan cache() sudah efisien — pertahankan
- ✓ revalidate = 300 (ISR 5 menit) sudah benar untuk company profile — pertahankan
- ✓ Collection Clients (tidak di PRD) bisa dipertahankan — tidak merugikan

---

*End of Document — AgentPrompt_CompanyProfile v1.0 | September 2026*