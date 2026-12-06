
export interface MediaEntry{ date:string; titleJa:string; titleEn:string; typeJa:string; typeEn:string; noteJa:string; noteEn:string; url?:string; }
// Only entries grounded in the activities listed in the brief. No invented media coverage.
export const media: MediaEntry[] = [
 {date:"2026-12-03",titleJa:"SSLP DEMO DAY 登壇（見守りくん）",titleEn:"SSLP Demo Day presentation (Mimamori)",typeJa:"登壇",typeEn:"Talk",noteJa:"Sendai Startup Studio Launch Program の DEMO DAY での発表。",noteEn:"Presentation at the Sendai Startup Studio Launch Program Demo Day."},
 {date:"2026-12-05",titleJa:"信州ベンチャーコンテスト2026 ポスターセッション発表",titleEn:"Shinshu Venture Contest 2026 poster presentation",typeJa:"登壇",typeEn:"Talk",noteJa:"ポスターセッション賞を受賞。",noteEn:"Received the Poster Session Award."},
];
