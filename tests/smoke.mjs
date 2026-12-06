import fs from 'node:fs'; import assert from 'node:assert';
const routes=["","about","projects","research","publications","achievements","education","philosophy","journal","media","contact"];
for(const r of routes){ const p=r?`src/app/[locale]/${r}/page.tsx`:"src/app/[locale]/page.tsx"; assert.ok(fs.existsSync(p),`missing route ${p}`); }
for(const f of ["src/data/projects.ts","src/data/achievements.ts","src/data/profile.ts","src/data/publications.ts","src/data/journal.ts"]){ assert.ok(fs.existsSync(f),`missing ${f}`); const t=fs.readFileSync(f,"utf8"); assert.ok(t.length>50); }
const proj=fs.readFileSync("src/data/projects.ts","utf8");
for(const slug of ["mimamori","naft","culture-fitting-room","kitakata-ramen"]) assert.ok(proj.includes(slug),`missing project ${slug}`);
const ach=fs.readFileSync("src/data/achievements.ts","utf8"); assert.ok(!ach.includes("みんなの夢AWARD"),"applied-only contest must not be in achievements");
console.log("smoke ok: routes="+routes.length+" projects=4 data files parse (text check)");
