"use client";

import { useState } from "react";
import Link from "next/link";

// ── interface: オブジェクトの形を定義 ────────────────────────
interface User {
  id: number;
  name: string;
  email: string;
  age?: number; // ? をつけると省略可能（optional）
}

// ── type alias: 型に名前をつける ─────────────────────────────
type Status = "active" | "inactive" | "pending"; // Union 型

// ── Generics: 型を引数として受け取る ────────────────────────
function getFirst<T>(arr: T[]): T | undefined {
  return arr[0];
}

// ── interface を使ったコンポーネントの props 定義 ────────────
interface UserCardProps {
  user: User;
  status: Status;
}

function UserCard({ user, status }: UserCardProps) {
  const statusColor: Record<Status, string> = {
    active: "bg-green-100 text-green-700",
    inactive: "bg-gray-100 text-gray-600",
    pending: "bg-yellow-100 text-yellow-700",
  };

  return (
    <div className="border rounded-lg p-4 flex justify-between items-start">
      <div>
        <div className="font-semibold">{user.name}</div>
        <div className="text-sm text-gray-500">{user.email}</div>
        {user.age && <div className="text-sm text-gray-400">年齢: {user.age}</div>}
      </div>
      <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor[status]}`}>
        {status}
      </span>
    </div>
  );
}

const sampleUsers: User[] = [
  { id: 1, name: "田中 太郎", email: "tanaka@example.com", age: 28 },
  { id: 2, name: "鈴木 花子", email: "suzuki@example.com" },
  { id: 3, name: "佐藤 次郎", email: "sato@example.com", age: 35 },
];

const statuses: Status[] = ["active", "pending", "inactive"];

export default function TypeScriptPage() {
  const [selectedStatus, setSelectedStatus] = useState<Status>("active");

  // Generics の使用例
  const firstUser = getFirst<User>(sampleUsers);
  const firstNumber = getFirst<number>([10, 20, 30]);

  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <Link href="/" className="text-blue-500 hover:underline text-sm">← トップに戻る</Link>
      <h1 className="text-2xl font-bold mt-4 mb-6">TypeScript 型定義</h1>

      {/* interface */}
      <section className="border rounded-lg p-5 mb-6">
        <h2 className="font-bold text-lg mb-1">interface — オブジェクトの型</h2>
        <p className="text-sm text-gray-500 mb-4">
          <code>interface User</code> で定義したユーザーを表示。<code>age?</code> は省略可能フィールド。
        </p>
        <div className="space-y-3">
          {sampleUsers.map((user, i) => (
            <UserCard key={user.id} user={user} status={statuses[i % 3]} />
          ))}
        </div>
      </section>

      {/* Union 型 */}
      <section className="border rounded-lg p-5 mb-6">
        <h2 className="font-bold text-lg mb-1">Union 型 — 取りうる値を限定</h2>
        <p className="text-sm text-gray-500 mb-4">
          <code>type Status = "active" | "inactive" | "pending"</code> のように、
          文字列リテラルで取りうる値を絞れる。
        </p>
        <div className="flex gap-2 mb-3">
          {(["active", "inactive", "pending"] as Status[]).map((s) => (
            <button
              key={s}
              onClick={() => setSelectedStatus(s)}
              className={`px-3 py-1 rounded border text-sm ${
                selectedStatus === s ? "bg-blue-500 text-white border-blue-500" : "hover:bg-gray-50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <p className="text-sm">選択中: <strong>{selectedStatus}</strong></p>
      </section>

      {/* Generics */}
      <section className="border rounded-lg p-5 mb-6">
        <h2 className="font-bold text-lg mb-1">Generics — 型を引数にする</h2>
        <p className="text-sm text-gray-500 mb-4">
          <code>getFirst&lt;T&gt;(arr: T[]): T | undefined</code> のように書くと、
          どんな型の配列にも使い回せる関数を作れる。
        </p>
        <div className="bg-gray-50 rounded p-3 text-sm space-y-1">
          <div>getFirst&lt;User&gt;(sampleUsers) → <strong>{firstUser?.name}</strong></div>
          <div>getFirst&lt;number&gt;([10, 20, 30]) → <strong>{firstNumber}</strong></div>
        </div>
      </section>
    </main>
  );
}
