# 公開前 事実確認チェックリスト / Pre-publication Fact-Check Checklist

## Wording rules (enforced in content)
- [x] Keio SFC doctoral program is worded as an aspiration only (進学を希望 / hopes to pursue) — never enrolled/accepted.
- [x] Mimamori: implemented vs. concept distinguished per feature; no medical diagnosis claim.
- [x] NaFT: existing implementation is dMRV-side only; Market / tokenization / stablecoin labelled future vision.
- [x] Culture Fitting Room: みんなの夢AWARD is "applied, result pending" — NOT listed as an award.
- [x] Kitakata Ramen: formal collaboration with Marui Group / Kitakata City / 老麺会 is stated as NOT confirmed; concept stage.
- [x] Publications: none listed (honest empty state, "in preparation").
- [x] Hero portrait: placeholder only; no generated fake portrait; the Books Lib graphic at ~/workspace/profile-images/user-profile-reference.jpg was NOT used.
- [x] Photo provided by the user (Keio SFC visit) is used at `public/images/takahito-keio-sfc-visit.jpg` in the Home Personal Statement section and on the About page, ALWAYS with the aspiration caption — JA: 「慶應義塾大学湘南藤沢キャンパス訪問時（博士課程への進学を希望）」 / EN: "Visiting Keio University Shonan Fujisawa Campus — the doctoral program he hopes to join". It is never presented as evidence of enrolment or affiliation.
- [x] Achievement categories kept distinct (受賞/採択/ファイナリスト/修了/参加/選考通過); applied-only contests excluded.
- [x] No private address, family, health or dispute information published.

## Unresolved / 未確認事項一覧 (verify before public launch)
1. **Official URLs for each achievement are UNVERIFIED** — no `url` fields are populated. Add each only after checking the organiser's official page (name, year, organiser, category).
2. **Hero / fieldwork photos still open** — the hero still uses a text placeholder, and fieldwork/award photos are not included yet; add real photos (with rights/consent) when available. (The Keio SFC visit photo has been provided and is in use with its aspiration caption — see above.)
3. **SPARK! TOHOKU attribution** — per the user's verified records, SPARK! TOHOKU (学生ファイナリスト・EO North Japan賞) was for **NaFT, not Mimamori**. It is therefore kept project-neutral in the achievements timeline and is NOT listed under Mimamori's project achievements.
4. **Keio SFC aspiration wording** — re-check on every edit (see above).
5. **Marui / Kitakata City / 老麺会 collaboration unconfirmed** — do not upgrade wording until a formal agreement exists.
6. **みんなの夢AWARD result pending** — update Culture Fitting Room status only after the result is confirmed.
7. **Publications: none yet** — keep the empty state until a real publication exists.
8. **Production domain not set** — `NEXT_PUBLIC_SITE_URL` defaults to a placeholder (`https://takahitoyumita.example.com`); set the real domain in Vercel env before launch so canonical/hreflang/sitemap are correct.
9. **Contact email** — the contact form is UI-only with a `mailto:contact@example.com` placeholder action; replace with the real contact route/address before launch. No backend/secrets are included.
10. Organiser names / official English titles for several Japanese programs are transliterations — verify official English names if English precision is required.
