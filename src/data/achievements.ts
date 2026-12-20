
export type AchCategory="award"|"selected"|"finalist"|"completed"|"participation"|"screening";
export interface Achievement{ year:number; titleJa:string; titleEn:string; category:AchCategory; project?:string; url?:string; }
export const categoryLabelJa:Record<AchCategory,string>={award:"受賞",selected:"採択",finalist:"ファイナリスト",completed:"修了",participation:"参加",screening:"選考通過"};
export const categoryLabelEn:Record<AchCategory,string>={award:"Award",selected:"Selected",finalist:"Finalist",completed:"Completed",participation:"Participation",screening:"Screening passed"};
export const achievements: Achievement[] = [
 {year:2025,titleJa:"HAKOBUNE STARTUP CONTEST 4th Batch",titleEn:"HAKOBUNE STARTUP CONTEST 4th Batch",category:"screening"},
 {year:2025,titleJa:"Sendai Global Startup Campus",titleEn:"Sendai Global Startup Campus",category:"participation"},
 {year:2025,titleJa:"ふくしまイノベーションプログラム",titleEn:"Fukushima Innovation Program",category:"participation"},
 {year:2025,titleJa:"WebX2025 招待参加",titleEn:"WebX2025 — invited participation",category:"participation"},
 {year:2025,titleJa:"リアルファンディングinやまなし ファイナリスト",titleEn:"Real Funding in Yamanashi — Finalist",category:"finalist"},
 {year:2025,titleJa:"AgriTech Lab ベスト提言賞",titleEn:"AgriTech Lab — Best Proposal Award",category:"award"},
 {year:2025,titleJa:"SPARK! TOHOKU 学生ファイナリスト・EO North Japan賞",titleEn:"SPARK! TOHOKU — Student Finalist / EO North Japan Award",category:"finalist"},
 {year:2025,titleJa:"福島大学大学院ビジネスキャリアプログラム修了",titleEn:"Fukushima University Graduate Business Career Program — Completed",category:"completed"},
 {year:2026,titleJa:"東京大学松尾・岩澤研究室 AI経営寄附講座 修了",titleEn:"University of Tokyo, Matsuo–Iwasawa Lab, AI Management Endowed Course — Completed",category:"completed"},
 {year:2026,titleJa:"G-7奨学財団 奨学生採用内定",titleEn:"G-7 Scholarship Foundation — Scholarship offer (internal decision)",category:"screening"},
 {year:2026,titleJa:"WebX2026 参加",titleEn:"WebX2026 — Participation",category:"participation"},
 {year:2026,titleJa:"GX検定ベーシック 取得",titleEn:"GX Certification Basic — Obtained",category:"completed"},
 {year:2026,titleJa:"Sendai Startup Studio Launch Program 採択",titleEn:"Sendai Startup Studio Launch Program — Selected",category:"selected"},
 {year:2026,titleJa:"せんだい共創ラボ 採択",titleEn:"Sendai Co-creation Lab — Selected",category:"selected"},
 {year:2026,titleJa:"いざ鎌倉 学生ビジネスコンテスト ファイナリスト",titleEn:"Iza Kamakura Student Business Contest — Finalist",category:"finalist"},
 {year:2026,titleJa:"やまなしインパクトチャレンジ 採択",titleEn:"Yamanashi Impact Challenge — Selected",category:"selected"},
 {year:2026,titleJa:"全国アントレプレナーシップ人材育成プログラム 東北会場選抜",titleEn:"National Entrepreneurship Development Program — Tohoku selection",category:"screening"},
 {year:2026,titleJa:"DREAM JAPAN PROJECT 2026 自由起業アイデアコース 第3位",titleEn:"DREAM JAPAN PROJECT 2026, Free Entrepreneurship Idea Course — 3rd Place",category:"award"},
 {year:2026,titleJa:"きたぎん Business Pitch 2026 ファイナリスト",titleEn:"Kitagin Business Pitch 2026 — Finalist",category:"finalist"},
 {year:2026,titleJa:"信州ベンチャーコンテスト2026 ポスターセッション賞",titleEn:"Shinshu Venture Contest 2026 — Poster Session Award",category:"award"},
 {year:2026,titleJa:"KAiGO Design Award 地域予選進出",titleEn:"KAiGO Design Award — Advanced to regional qualifier",category:"screening"},
 {year:2026,titleJa:"一般財団法人学生サポートセンター 令和8年度（第24回）学生ビジネスプランコンテスト アイデア賞",titleEn:"Student Support Center — 24th Student Business Plan Contest, Idea Award",category:"award",project:"Mimamori",url:"https://www.gakusei-sc.or.jp/pdf/r8_result.pdf"},
];
