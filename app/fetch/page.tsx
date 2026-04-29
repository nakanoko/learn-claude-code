"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// JSONPlaceholder（無料のフェイク API）から取得するデータの型
interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

// データフェッチの状態を表す型
type FetchState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

// 再利用できるカスタムフック
function useFetch<T>(url: string, enabled: boolean) {
  const [state, setState] = useState<FetchState<T>>({ status: "idle" });

  useEffect(() => {
    if (!enabled) return;
    setState({ status: "loading" });

    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<T>;
      })
      .then((data) => setState({ status: "success", data }))
      .catch((err) => {
        if (err.name === "AbortError") return; // コンポーネントがアンマウントされた場合は無視
        setState({ status: "error", message: err.message });
      });

    // クリーンアップ: コンポーネントがアンマウントされたらリクエストをキャンセル
    return () => controller.abort();
  }, [url, enabled]);

  return state;
}

function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="space-y-3">
      {posts.map((post) => (
        <div key={post.id} className="border rounded-lg p-4">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-medium capitalize">{post.title}</h3>
            <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full shrink-0">
              #{post.id}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default function FetchPage() {
  const [enabled, setEnabled] = useState(false);
  const [count, setCount] = useState(5);

  const url = `https://jsonplaceholder.typicode.com/posts?_limit=${count}`;
  const state = useFetch<Post[]>(url, enabled);

  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <Link href="/" className="text-blue-500 hover:underline text-sm">← トップに戻る</Link>
      <h1 className="text-2xl font-bold mt-4 mb-6">データフェッチ</h1>

      <section className="border rounded-lg p-5 mb-6 bg-blue-50">
        <h2 className="font-semibold mb-2">このデモで学べること</h2>
        <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
          <li>カスタムフック (<code>useFetch</code>) でフェッチロジックを再利用</li>
          <li>Union 型でローディング/成功/エラー状態を型安全に管理</li>
          <li><code>AbortController</code> でアンマウント時のリクエストキャンセル</li>
          <li>外部 API: <code>jsonplaceholder.typicode.com</code></li>
        </ul>
      </section>

      <div className="flex items-center gap-4 mb-6">
        <div>
          <label className="text-sm font-medium mr-2">取得件数:</label>
          <select
            value={count}
            onChange={(e) => { setCount(Number(e.target.value)); setEnabled(false); }}
            className="border rounded px-2 py-1 text-sm"
          >
            {[3, 5, 10].map((n) => (
              <option key={n} value={n}>{n} 件</option>
            ))}
          </select>
        </div>
        <button
          onClick={() => setEnabled(true)}
          className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-medium"
        >
          データを取得
        </button>
        {state.status !== "idle" && (
          <button
            onClick={() => setEnabled(false)}
            className="px-3 py-2 text-sm border rounded-lg hover:bg-gray-50"
          >
            リセット
          </button>
        )}
      </div>

      {state.status === "idle" && (
        <p className="text-gray-400 text-sm">「データを取得」ボタンを押してください。</p>
      )}
      {state.status === "loading" && (
        <div className="flex items-center gap-2 text-gray-500">
          <span className="animate-spin text-blue-400">⟳</span>
          <span>読み込み中...</span>
        </div>
      )}
      {state.status === "error" && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          エラー: {state.message}
        </div>
      )}
      {state.status === "success" && <PostList posts={state.data} />}
    </main>
  );
}
