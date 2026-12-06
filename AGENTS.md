# Repository instructions

## 日本語の編集

日本語版の本文、UIラベル、メタデータ、活動記録を追加・修正するときは、常に [yomiyasu](https://github.com/Takzin1/yomiyasu) で推敲してください。未導入の環境では `npx skills add nanaism/yomiyasu` で導入し、SKILL.md を読んでから作業してください。

- 原文の主張、数値、固有名詞、実装状況、確度、時制、否定・条件を維持する。
- 直訳調、曖昧な主述、冗長な名詞の連続、開発者向けのメタ説明を見直す。
- 本人のキャッチコピー、研究上の専門用語、正式名称は尊重する。
- 公開ページと src/data の重複する日本語をともに確認する。英語版は別途指定がない限り変更しない。
- 推敲前後を比較し、利用できる環境では yomiyasu の付属 lint/check を実行する。公開前には npm run typecheck、npm run lint、npm test、npm run build を実行する。
