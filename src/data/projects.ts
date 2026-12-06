
export type ProjectStatus="implemented"|"prototype"|"concept"|"future";
export interface Project { slug:string; num:string; nameJa:string; nameEn:string; categories:string[]; summaryJa:string; summaryEn:string; statusJa:string; statusEn:string; features:{labelJa:string;labelEn:string;status:ProjectStatus}[]; achievementsJa:string[]; noteJa?:string; noteEn?:string; }
export const projects: Project[] = [
 { slug:"mimamori", num:"01", nameJa:"見守りくん — Mimamori Project", nameEn:"Mimamori — Mimamori Project", categories:["CareTech","RegTech","GovTech","AI"],
   summaryJa:"介護・医療・福祉の現場で制度対応と情報管理を支援し、業務負担の軽減を目指すプロダクトです。現在は介護分野に特化したRegTechとして開発を進めています。AIによる診断や医療行為は行いません。",
   summaryEn:"A product to reduce institutional-compliance and information-management burden in care and welfare settings, evolving into care-specialised RegTech. It performs no medical diagnosis or medical acts.",
   statusJa:"MVP開発・現場検証段階", statusEn:"MVP development & field validation",
   features:[
     {labelJa:"法令・行政通知・自治体ごとの制度の変更箇所を検出",labelEn:"Diff detection across laws, notices and municipal rules",status:"concept"},
     {labelJa:"運用規程・マニュアル・帳票の必要な箇所だけを更新",labelEn:"Pinpoint-only revision of manuals and forms",status:"concept"},
     {labelJa:"既存介護SaaS向けAPI・プラグイン",labelEn:"API / plugin for existing care SaaS",status:"future"},
     {labelJa:"Human-in-the-Loop（最終判断は人が行う）",labelEn:"Human-in-the-loop (final decisions by people)",status:"prototype"},
     {labelJa:"証拠保存・監査対応",labelEn:"Evidence retention & audit support",status:"concept"},
     {labelJa:"災害時の支援状況管理",labelEn:"Support-status management in disasters",status:"prototype"},
   ],
   achievementsJa:["DREAM JAPAN PROJECT 2026 自由起業アイデアコース 第3位","信州ベンチャーコンテスト2026 ポスターセッション賞","Sendai Startup Studio Launch Program 採択","やまなしインパクトチャレンジ 採択","きたぎん Business Pitch 2026 ファイナリスト","KAiGO Design Award 地域予選進出"] },
 { slug:"naft", num:"02", nameJa:"NaFT", nameEn:"NaFT", categories:["ClimateTech","Web3","dMRV","Climate Finance"],
   summaryJa:"一次産業の環境価値を測定・証明し、その価値を経済的な還元につなげるためのプロジェクトです。将来は日本やアジアの一次産業に適した環境価値の流通基盤を構築することを目指します。",
   summaryEn:"Supporting measurement, proof and economic return of environmental value in primary industries, aiming at an environmental-value circulation platform for Japan and Asia.",
   statusJa:"dMRVは研究プロトタイプ、Marketなどは将来構想", statusEn:"Research prototype (dMRV) / Market etc. are future vision",
   features:[
     {labelJa:"Digital MRV",labelEn:"Digital MRV",status:"prototype"},
     {labelJa:"Evidence Compiler",labelEn:"Evidence Compiler",status:"prototype"},
     {labelJa:"Re-verification Engine",labelEn:"Re-verification Engine",status:"prototype"},
     {labelJa:"Carbon Credits",labelEn:"Carbon Credits",status:"future"},
     {labelJa:"ステーブルコイン決済",labelEn:"Stablecoin settlement",status:"future"},
     {labelJa:"Tokenized Environmental Assets",labelEn:"Tokenized Environmental Assets",status:"future"},
   ], achievementsJa:[], noteJa:"現在実装しているのはdMRVのみです。Market、トークン化、ステーブルコイン決済は将来の構想であり、まだ実装していません。", noteEn:"Existing implementation is dMRV-side only. Market, tokenisation and stablecoin settlement are future concepts, not implemented." },
 { slug:"culture-fitting-room", num:"03", nameJa:"カルチャー試着室 — Culture Fitting Room", nameEn:"Culture Fitting Room", categories:["CareerTech","AI","Human Capital"],
   summaryJa:"現在の学歴や能力から就職先を推薦するのではなく、本人が望む将来像から逆算し、必要な能力・経験・資格と行動計画を考えるためのキャリア形成支援プロダクトです。先入観で人間の可能性を制限しないことを大切にしています。",
   summaryEn:"Career support that starts from the future a person wants — not from current credentials — and backcasts the skills, experience, qualifications and actions needed. Do not limit human possibility by preconception.",
   statusJa:"プロトタイプ公開中／みんなの夢AWARD 応募済み（結果未確定）", statusEn:"Prototype live / Applied to Minna no Yume AWARD (result pending)",
   features:[
     {labelJa:"希望する将来像から逆算したキャリア設計",labelEn:"Backcasting from a desired future",status:"prototype"},
     {labelJa:"公式情報と口コミの信頼性を確認",labelEn:"Fact-checking official information vs. reviews",status:"prototype"},
     {labelJa:"継続的な記憶と先回りした提案",labelEn:"Persistent memory & proactive suggestions",status:"future"},
   ], achievementsJa:["みんなの夢AWARD 応募済み（選考結果は確定後に更新）"] },
 { slug:"kitakata-ramen", num:"04", nameJa:"喜多方ラーメン共創プロジェクト", nameEn:"Kitakata Ramen Co-creation Project", categories:["Regional Co-creation","Cultural Heritage","FinTech"],
   summaryJa:"喜多方ラーメンの事業承継と、文化を継承するための持続的な財源づくりを目指す地域共創の構想です。高校時代から親しんできた喜多方ラーメンへの愛着と、地域に恩返しをしたいという思いが出発点です。",
   summaryEn:"A regional co-creation concept for succession and sustainable funding of Kitakata ramen culture, rooted in personal attachment formed during high-school years in Kitakata.",
   statusJa:"構想段階／丸井グループ「好き」を応援するビジネスコンテスト 応募済み", statusEn:"Concept stage / Applied to Marui Group 'Suki' contest",
   features:[
     {labelJa:"寄付型クレジットカード構想",labelEn:"Donation-linked credit card concept",status:"concept"},
     {labelJa:"全国のラーメンファンから地域へ継続的に資金が届く仕組み",labelEn:"Ongoing funding circulation from ramen fans nationwide",status:"concept"},
     {labelJa:"後継者募集・育成支援",labelEn:"Successor recruitment & training support",status:"concept"},
     {labelJa:"地域文化の継承・実践型アントレプレナーシップ教育",labelEn:"Cultural heritage & practice-based entrepreneurship education",status:"concept"},
   ], achievementsJa:[], noteJa:"このプロジェクトは構想段階です。丸井グループ、喜多方市、老麺会との正式な協業はまだ決まっていません。", noteEn:"Formal collaboration with Marui Group, Kitakata City and the Romenkai is NOT confirmed; this project is at concept stage." },
];
export function getProject(slug:string){ return projects.find(p=>p.slug===slug); }
