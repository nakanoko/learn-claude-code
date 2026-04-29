"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

// ── useState: カウンター ──────────────────────────────────────
function CounterDemo() {
  const [count, setCount] = useState<number>(0);

  return (
    <section className="border rounded-lg p-5 mb-6">
      <h2 className="font-bold text-lg mb-1">useState — カウンター</h2>
      <p className="text-sm text-gray-500 mb-4">
        <code>useState</code> でコンポーネント内の値を保持する。変更すると再レンダリングされる。
      </p>
      <div className="flex items-center gap-4">
        <button
          onClick={() => setCount((c) => c - 1)}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          −
        </button>
        <span className="text-2xl font-mono w-12 text-center">{count}</span>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          ＋
        </button>
        <button
          onClick={() => setCount(0)}
          className="px-4 py-2 bg-red-100 text-red-600 rounded hover:bg-red-200"
        >
          リセット
        </button>
      </div>
    </section>
  );
}

// ── useEffect: タイマー ──────────────────────────────────────
function TimerDemo() {
  const [seconds, setSeconds] = useState<number>(0);
  const [running, setRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!running) return;
    // マウント/依存変更時に実行
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    // クリーンアップ: アンマウントや依存変更時に実行
    return () => clearInterval(id);
  }, [running]); // running が変化したときだけ再実行

  return (
    <section className="border rounded-lg p-5 mb-6">
      <h2 className="font-bold text-lg mb-1">useEffect — タイマー</h2>
      <p className="text-sm text-gray-500 mb-4">
        <code>useEffect</code> で副作用（タイマーや API 呼び出しなど）を管理する。
        第 2 引数の依存配列で実行タイミングを制御できる。
      </p>
      <div className="flex items-center gap-4">
        <span className="text-3xl font-mono">{seconds}s</span>
        <button
          onClick={() => setRunning((r) => !r)}
          className={`px-4 py-2 rounded text-white ${running ? "bg-yellow-500 hover:bg-yellow-600" : "bg-green-500 hover:bg-green-600"}`}
        >
          {running ? "停止" : "開始"}
        </button>
        <button
          onClick={() => { setRunning(false); setSeconds(0); }}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          リセット
        </button>
      </div>
    </section>
  );
}

// ── useRef: フォーカス制御 ───────────────────────────────────
function RefDemo() {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <section className="border rounded-lg p-5 mb-6">
      <h2 className="font-bold text-lg mb-1">useRef — DOM 参照</h2>
      <p className="text-sm text-gray-500 mb-4">
        <code>useRef</code> で DOM 要素への参照を保持できる。再レンダリングを起こさずに値を保存することもできる。
      </p>
      <div className="flex gap-3">
        <input
          ref={inputRef}
          type="text"
          placeholder="テキストを入力..."
          className="border rounded px-3 py-2 flex-1"
        />
        <button
          onClick={() => inputRef.current?.focus()}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
        >
          フォーカス
        </button>
      </div>
    </section>
  );
}

export default function HooksPage() {
  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <Link href="/" className="text-blue-500 hover:underline text-sm">← トップに戻る</Link>
      <h1 className="text-2xl font-bold mt-4 mb-6">React Hooks</h1>
      <CounterDemo />
      <TimerDemo />
      <RefDemo />
    </main>
  );
}
