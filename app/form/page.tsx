"use client";

import { useState } from "react";
import Link from "next/link";

interface FormData {
  name: string;
  email: string;
  age: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  age?: string;
  message?: string;
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) {
    errors.name = "名前は必須です";
  } else if (data.name.length < 2) {
    errors.name = "名前は 2 文字以上で入力してください";
  }

  if (!data.email.trim()) {
    errors.email = "メールアドレスは必須です";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "正しいメールアドレスを入力してください";
  }

  if (data.age && (isNaN(Number(data.age)) || Number(data.age) < 0 || Number(data.age) > 120)) {
    errors.age = "年齢は 0〜120 の数値を入力してください";
  }

  if (!data.message.trim()) {
    errors.message = "メッセージは必須です";
  } else if (data.message.length < 10) {
    errors.message = "メッセージは 10 文字以上で入力してください";
  }

  return errors;
}

const initialForm: FormData = { name: "", email: "", age: "", message: "" };

export default function FormPage() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormData | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // 入力時にそのフィールドのエラーをリアルタイムでクリア
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(form);
    setForm(initialForm);
    setErrors({});
  };

  return (
    <main className="min-h-screen p-8 max-w-xl mx-auto">
      <Link href="/" className="text-blue-500 hover:underline text-sm">← トップに戻る</Link>
      <h1 className="text-2xl font-bold mt-4 mb-6">フォームとバリデーション</h1>

      {submitted && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="font-semibold text-green-700 mb-2">送信完了！</p>
          <pre className="text-sm text-green-800 bg-green-100 rounded p-2 overflow-auto">
            {JSON.stringify(submitted, null, 2)}
          </pre>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* 名前 */}
        <div>
          <label className="block text-sm font-medium mb-1">
            名前 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              errors.name ? "border-red-400" : "border-gray-300"
            }`}
            placeholder="山田 太郎"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        {/* メール */}
        <div>
          <label className="block text-sm font-medium mb-1">
            メールアドレス <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              errors.email ? "border-red-400" : "border-gray-300"
            }`}
            placeholder="example@mail.com"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>

        {/* 年齢（任意） */}
        <div>
          <label className="block text-sm font-medium mb-1">年齢（任意）</label>
          <input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              errors.age ? "border-red-400" : "border-gray-300"
            }`}
            placeholder="25"
          />
          {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
        </div>

        {/* メッセージ */}
        <div>
          <label className="block text-sm font-medium mb-1">
            メッセージ <span className="text-red-500">*</span>
          </label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              errors.message ? "border-red-400" : "border-gray-300"
            }`}
            placeholder="10 文字以上で入力してください"
          />
          {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium transition-colors"
        >
          送信
        </button>
      </form>
    </main>
  );
}
