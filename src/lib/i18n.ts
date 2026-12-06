
export type Locale = "ja" | "en";
export const locales: Locale[] = ["ja","en"];
export const defaultLocale: Locale = "ja";
export function isLocale(v:string): v is Locale { return v==="ja"||v==="en"; }
export const dict = {
  ja: {
    nav:{about:"プロフィール",projects:"プロジェクト",research:"研究",publications:"論文・発表",achievements:"実績",education:"学歴・資格",philosophy:"哲学",journal:"ジャーナル",media:"メディア",contact:"お問い合わせ"},
    hero:{eyebrow:"弓田隆仁 — 研究者 / 起業家 / プロダクト開発者",title:"Research in the field.\nBuild for humanity.",sub:"現場から問いを生み、技術で社会を変え、知識を未来へ残す。",cta1:"プロジェクトを見る",cta2:"研究について"},
    statement:{label:"Personal Statement",title:"正しさと人間らしさの追求",body:"人間の自由、尊厳、対等性を重視します。技術や制度、組織の維持を目的として人間の可能性を制限するのではなく、人間の可能性を広げるために、技術と経済的な仕組みを設計します。地域課題を起点にプロダクトと事業を開発し、その収益によって個人の経済的自立と持続的な研究活動を支えることを目指しています。",photoCaption:"慶應義塾大学湘南藤沢キャンパス訪問時（博士課程への進学を希望）",photoAlt:"慶應義塾大学湘南藤沢キャンパスの案内板の前に立つ弓田隆仁"},
    sections:{projects:"Selected Projects",research:"Research Vision",achievements:"Selected Achievements",journal:"Fieldwork & Journal",philosophy:"Philosophy",contact:"Collaboration & Contact"},
    contactLead:"共同研究、事業共創、自治体・企業との実証、講演・取材のご相談を受け付けています。",
    footer:"研究者・起業家・プロダクト開発者。福島県会津地方出身、福島大学大学院在籍。",
    photoPlaceholder:"本人写真 — 掲載準備中（プレースホルダー）",
    implemented:"実装済み", concept:"構想", prototype:"研究プロトタイプ", future:"将来構想", status:"ステータス",
    viewAll:"すべて見る", readMore:"詳しく見る",
  },
  en: {
    nav:{about:"About",projects:"Projects",research:"Research",publications:"Publications",achievements:"Achievements",education:"Education",philosophy:"Philosophy",journal:"Journal",media:"Media",contact:"Contact"},
    hero:{eyebrow:"Takahito Yumita — Researcher / Founder / Product Developer",title:"Research in the field.\nBuild for humanity.",sub:"Questions from the field. Technology for society. Knowledge for the future.",cta1:"View projects",cta2:"About research"},
    statement:{label:"Personal Statement",title:"In pursuit of what is right — and what is human",body:"Freedom. Dignity. Equality. I design technology and economic systems not to limit human possibility in service of institutions, but to expand it. Starting from regional challenges, I build products and ventures whose revenue supports economic independence and sustained research.",photoCaption:"Visiting Keio University Shonan Fujisawa Campus — the doctoral program he hopes to join",photoAlt:"Takahito Yumita standing in front of the Keio University Shonan Fujisawa Campus sign"},
    sections:{projects:"Selected Projects",research:"Research Vision",achievements:"Selected Achievements",journal:"Fieldwork & Journal",philosophy:"Philosophy",contact:"Collaboration & Contact"},
    contactLead:"Enquiries about joint research, co-creation, field trials with municipalities and companies, talks and media are welcome.",
    footer:"Researcher, founder and product developer. From Aizu, Fukushima. Graduate student at Fukushima University.",
    photoPlaceholder:"Portrait — coming soon (placeholder)",
    implemented:"Implemented", concept:"Concept", prototype:"Research prototype", future:"Future vision", status:"Status",
    viewAll:"View all", readMore:"Read more",
  },
} as const;
export type Dict = typeof dict.ja;
export function getDict(l:Locale){ return dict[l]; }
export function loc(l:Locale, ja:string, en:string){ return l==="ja"?ja:en; }
