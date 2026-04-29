import Link from "next/link";

const topics = [
  {
    href: "/hooks",
    title: "React Hooks",
    description: "useState / useEffect / useRef の基本",
    color: "bg-blue-50 border-blue-200 hover:bg-blue-100",
  },
  {
    href: "/context",
    title: "Context API",
    description: "useContext でグローバルな状態管理",
    color: "bg-purple-50 border-purple-200 hover:bg-purple-100",
  },
  {
    href: "/typescript",
    title: "TypeScript 型定義",
    description: "interface / type / generics の使い方",
    color: "bg-green-50 border-green-200 hover:bg-green-100",
  },
  {
    href: "/form",
    title: "フォームとバリデーション",
    description: "入力フォームの作り方とバリデーション",
    color: "bg-yellow-50 border-yellow-200 hover:bg-yellow-100",
  },
  {
    href: "/fetch",
    title: "データフェッチ",
    description: "APIからデータを取得して表示する",
    color: "bg-red-50 border-red-200 hover:bg-red-100",
  },
  {
    href: "/api/hello",
    title: "API Route (JSON確認)",
    description: "Next.js の API Route サンプル（別タブで開く）",
    color: "bg-gray-50 border-gray-200 hover:bg-gray-100",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Next.js 学習サンプル</h1>
      <p className="text-gray-500 mb-8">
        React / Next.js / TypeScript の基本を実際に動かして学ぶためのプロジェクトです。
      </p>
      <div className="grid gap-4">
        {topics.map((topic) => (
          <Link
            key={topic.href}
            href={topic.href}
            className={`block border rounded-lg p-5 transition-colors ${topic.color}`}
          >
            <div className="font-semibold text-lg">{topic.title}</div>
            <div className="text-gray-600 text-sm mt-1">{topic.description}</div>
          </Link>
        ))}
      </div>
    </main>
  );
}
