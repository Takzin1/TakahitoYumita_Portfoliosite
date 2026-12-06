
export type ProjectStatus="implemented"|"prototype"|"concept"|"future";
export interface Project { slug:string; num:string; nameJa:string; nameEn:string; categories:string[]; summaryJa:string; summaryEn:string; statusJa:string; statusEn:string; features:{labelJa:string;labelEn:string;status:ProjectStatus}[]; achievementsJa:string[]; noteJa?:string; noteEn?:string; }
export const projects: Project[] = [
 { slug:"mimamori", num:"01", nameJa:"見守りくん — Mimamori Project", nameEn:"Mimamori — Mimamori Project", categories:["CareTech","RegTech","GovTech","AI"],
   summaryJa:"介護・医療・福祉現場における制度対応や情報管理、業務負担の軽減を目的としたプロダクト。現在は介護特化型RegTechへの進化を進めています。AIによる診断や医療行為は行いません。",
   summaryEn:"A product to reduce institutional-compliance and information-management burden in care and welfare settings, evolving into care-specialised RegTech. It performs no medical diagnosis or medical acts.",
   statusJa:"MVP開発・現場検証段階", statusEn:"MVP development & field validation",
   features:[
     {labelJa:"法令・行政通知・自治体別制度の差分検知",labelEn:"Diff detection across laws, notices and municipal rules",status:"concept"},
     {labelJa:"運用規程・マニュアル・帳票のピンポイント更新（必要箇所のみ）",labelEn:"Pinpoint-only revision of manuals and forms",status:"concept"},
     {labelJa:"既存介護SaaS向けAPI・プラグイン",labelEn:"API / plugin for existing care SaaS",status:"future"},
     {labelJa:"Human-in-the-Loop（最終判断は人）",labelEn:"Human-in-the-loop (final decisions by people)",status:"prototype"},
     {labelJa:"証拠保存・監査対応",labelEn:"Evidence retention & audit support",status:"concept"},
     {labelJa:"災害時の支援状況管理",labelEn:"Support-status management in disasters",status:"prototype"},
   ],
   achievementsJa:["DREAM JAPAN PROJECT 2026 自由起業アイデアコース 第3位","信州ベンチャーコンテスト2026 ポスターセッション賞","Sendai Startup Studio Launch Program 採択","やまなしインパクトチャレンジ 採択","きたぎん Business Pitch 2026 ファイナリスト","KAiGO Design Award 地域予選進出"] },
 { slug:"naft", num:"02", nameJa:"NaFT", nameEn:"NaFT", categories:["ClimateTech","Web3","dMRV","Climate Finance"],
   summaryJa:"一次産業における環境価値の測定、証明、経済的還元を支援するプロジェクト。将来的には日本およびアジアの一次産業に適合した環境価値流通基盤の構築を目指します。",
   summaryEn:"Supporting measurement, proof and economic return of environmental value in primary industries, aiming at an environmental-value circulation platform for Japan and Asia.",
   statusJa:"dMRV側は研究プロトタイプ／Market等は将来構想", statusEn:"Research prototype (dMRV) / Market etc. are future vision",
   features:[
     {labelJa:"Digital MRV",labelEn:"Digital MRV",status:"prototype"},
     {labelJa:"Evidence Compiler",labelEn:"Evidence Compiler",status:"prototype"},
     {labelJa:"Re-verification Engine",labelEn:"Re-verification Engine",status:"prototype"},
     {labelJa:"Carbon Credits",labelEn:"Carbon Credits",status:"future"},
     {labelJa:"Stablecoin決済",labelEn:"Stablecoin settlement",status:"future"},
     {labelJa:"Tokenized Environmental Assets",labelEn:"Tokenized Environmental Assets",status:"future"},
   ], achievementsJa:[], noteJa:"既存実装はdMRV側のみです。Market／トークン化／ステーブルコイン決済は将来構想であり、実装済みではありません。", noteEn:"Existing implementation is dMRV-side only. Market, tokenisation and stablecoin settlement are future concepts, not implemented." },
 { slug:"culture-fitting-room", num:"03", nameJa:"カルチャー試着室 — Culture Fitting Room", nameEn:"Culture Fitting Room", categories:["CareerTech","AI","Human Capital"],
   summaryJa:"現在の学歴や能力から就職先を推薦する従来型支援ではなく、本人が希望する将来像を起点に、必要な能力・経験・資格・行動計画を逆算するキャリア形成支援プロダクト。先入観によって、人間の可能性を制限しない。",
   summaryEn:"Career support that starts from the future a person wants — not from current credentials — and backcasts the skills, experience, qualifications and actions needed. Do not limit human possibility by preconception.",
   statusJa:"プロトタイプ公開中／みんなの夢AWARD 応募済み（結果未確定）", statusEn:"Prototype live / Applied to Minna no Yume AWARD (result pending)",
   features:[
     {labelJa:"希望する将来像を起点とした逆算設計",labelEn:"Backcasting from a desired future",status:"prototype"},
     {labelJa:"公式情報と口コミの蓋然性のファクトチェック",labelEn:"Fact-checking official information vs. reviews",status:"prototype"},
     {labelJa:"継続記憶・先回り提案",labelEn:"Persistent memory & proactive suggestions",status:"future"},
   ], achievementsJa:["みんなの夢AWARD 応募済み（選考結果は確定後に更新）"] },
 { slug:"kitakata-ramen", num:"04", nameJa:"喜多方ラーメン共創プロジェクト", nameEn:"Kitakata Ramen Co-creation Project", categories:["Regional Co-creation","Cultural Heritage","FinTech"],
   summaryJa:"喜多方ラーメン文化の事業承継と持続可能な財源形成を目的とした地域共創構想。原体験は、高校時代から親しんできた喜多方ラーメン文化への愛着と地域への恩返しです。",
   summaryEn:"A regional co-creation concept for succession and sustainable funding of Kitakata ramen culture, rooted in personal attachment formed during high-school years in Kitakata.",
   statusJa:"構想段階／丸井グループ「好き」を応援するビジネスコンテスト 応募済み", statusEn:"Concept stage / Applied to Marui Group 'Suki' contest",
   features:[
     {labelJa:"寄付型クレジットカード構想",labelEn:"Donation-linked credit card concept",status:"concept"},
     {labelJa:"全国のラーメンファンによる継続的な資金還流",labelEn:"Ongoing funding circulation from ramen fans nationwide",status:"concept"},
     {labelJa:"後継者募集・育成支援",labelEn:"Successor recruitment & training support",status:"concept"},
     {labelJa:"地域文化の継承・実践型アントレプレナーシップ教育",labelEn:"Cultural heritage & practice-based entrepreneurship education",status:"concept"},
   ], achievementsJa:[], noteJa:"丸井グループ、喜多方市、老麺会との正式な協業は未確定であり、本プロジェクトは構想段階です。", noteEn:"Formal collaboration with Marui Group, Kitakata City and the Romenkai is NOT confirmed; this project is at concept stage." },
];
export function getProject(slug:string){ return projects.find(p=>p.slug===slug); }
