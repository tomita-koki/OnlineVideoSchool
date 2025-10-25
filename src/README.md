# クリエイトアカデミー

6ヶ月で動画クリエイターを目指すオンラインスクールのランディングページ

![クリエイトアカデミー](https://images.unsplash.com/photo-1658266592704-a53953f4a47c?w=1200&q=80)

## 🎯 概要

「クリエイトアカデミー」は、動画クリエイターを目指す方のためのオンラインスクールのランディングページです。
実践的なカリキュラムとプロのメンターサポートで、あなたの創造力を仕事に変えることをコンセプトにしています。

## ✨ 特徴

- **モダンなデザイン**: 紫をメインカラーとしたクールでクリエイティブな雰囲気
- **レスポンシブ対応**: モバイル・タブレット・デスクトップに完全対応
- **スムーズなアニメーション**: Motion (Framer Motion) による洗練されたアニメーション
- **7つのセクション**: ヒーロー、特徴、レビュー、料金、FAQ、CTA、フッター

## 🛠 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - 型安全性
- **Tailwind CSS v4** - スタイリング
- **Motion (Framer Motion)** - アニメーション
- **Vite** - ビルドツール
- **shadcn/ui** - UIコンポーネント
- **Lucide React** - アイコン

## 📦 インストール

```bash
# リポジトリをクローン
git clone https://github.com/user-name/OnlineVideoSchool.git
cd OnlineVideoSchool

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

## 🚀 デプロイ

### GitHub Pagesへのデプロイ

```bash
# ビルドしてGitHub Pagesにデプロイ
npm run deploy
```

### 手動デプロイ

```bash
# ビルド
npm run build

# distフォルダの内容をデプロイ
```

## 📁 プロジェクト構成

```
OnlineVideoSchool/
├── components/              # Reactコンポーネント
│   ├── HeroSection.tsx     # ヒーローセクション
│   ├── FeaturesSection.tsx # 特徴セクション
│   ├── ReviewsSection.tsx  # レビューセクション
│   ├── PricingSection.tsx  # 料金プランセクション
│   ├── FAQSection.tsx      # よくある質問セクション
│   ├── CTASection.tsx      # CTAセクション
│   ├── Footer.tsx          # フッター
│   └── ui/                 # shadcn/uiコンポーネント
├── styles/
│   └── globals.css         # グローバルスタイル
├── App.tsx                 # メインコンポーネント
├── main.tsx                # エントリーポイント
└── index.html              # HTMLテンプレート
```

## 🎨 デザインシステム

- **メインカラー**: Purple (#7c3aed - #581c87)
- **ベースカラー**: White (#ffffff)
- **アクセントカラー**: Indigo
- **フォント**: Noto Sans JP (400, 500, 700, 900)

## 📝 セクション詳細

1. **ヒーローセクション**: 印象的なビジュアルとキャッチコピー
2. **特徴セクション**: サービスの3つの主要な特徴
3. **レビューセクション**: 受講生の実際の声（4件）
4. **料金プランセクション**: 3つのプランオプション
5. **FAQセクション**: よくある質問と回答
6. **CTAセクション**: 最終的な行動喚起
7. **フッター**: リンクと著作権情報

## 🌐 ライブデモ

[https://user-name.github.io/OnlineVideoSchool/](https://user-name.github.io/OnlineVideoSchool/)

## 📄 ライセンス

MIT License

## 👤 作成者

Created with Figma Make

---

**Note**: このプロジェクトは教育・デモンストレーション目的で作成されたものです。
