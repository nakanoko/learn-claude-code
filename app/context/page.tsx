"use client";

import Link from "next/link";
import { ThemeProvider, useTheme } from "./ThemeContext";

// 深くネストされた子コンポーネント（props なしで theme にアクセスできる）
function ThemedCard() {
  const { theme } = useTheme();
  return (
    <div
      className={`rounded-lg p-4 mt-4 transition-colors ${
        theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-gray-900 border"
      }`}
    >
      <p>このカードは Context の theme を直接読んでいます。</p>
      <p className="text-sm mt-1 opacity-70">現在のテーマ: <strong>{theme}</strong></p>
    </div>
  );
}

function ToggleButton() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className={`px-5 py-2 rounded-lg font-medium transition-colors ${
        theme === "dark"
          ? "bg-yellow-400 text-black hover:bg-yellow-300"
          : "bg-gray-800 text-white hover:bg-gray-700"
      }`}
    >
      {theme === "dark" ? "ライトモードに切替" : "ダークモードに切替"}
    </button>
  );
}

function ContextDemo() {
  const { theme } = useTheme();
  return (
    <section
      className={`rounded-lg p-6 transition-colors ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-50"
      }`}
    >
      <h2 className="font-bold text-lg mb-3">テーマ切替デモ</h2>
      <p className="text-sm text-gray-500 mb-4">
        <code>ThemeProvider</code> が提供する <code>theme</code> を、props なしで
        どの子コンポーネントからでも <code>useTheme()</code> で取得できる。
      </p>
      <ToggleButton />
      <ThemedCard />
    </section>
  );
}

export default function ContextPage() {
  return (
    // Provider でラップすることで、配下の全コンポーネントに値が届く
    <ThemeProvider>
      <main className="min-h-screen p-8 max-w-3xl mx-auto">
        <Link href="/" className="text-blue-500 hover:underline text-sm">← トップに戻る</Link>
        <h1 className="text-2xl font-bold mt-4 mb-6">Context API</h1>

        <div className="border rounded-lg p-5 mb-6 bg-blue-50">
          <h2 className="font-semibold mb-2">Context API とは？</h2>
          <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
            <li>props を使わずにコンポーネントツリー全体に値を渡せる</li>
            <li><code>createContext</code> → <code>Provider</code> → <code>useContext</code> の 3 ステップ</li>
            <li>テーマ、ログインユーザー情報、言語設定などに向いている</li>
          </ul>
        </div>

        <ContextDemo />
      </main>
    </ThemeProvider>
  );
}
