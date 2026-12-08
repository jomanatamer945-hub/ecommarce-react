"use client";

import { useState, type FormEvent } from "react";
import { changePassword } from "@/api/auth.api";

export default function ChangePasswordPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const fields = [
    { label: "Current password", value: currentPassword, onChange: setCurrentPassword, autoComplete: "current-password" },
    { label: "New password", value: password, onChange: setPassword, autoComplete: "new-password" },
    { label: "Confirm new password", value: rePassword, onChange: setRePassword, autoComplete: "new-password" },
  ];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (password !== rePassword) {
      setError("The new passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const result = await changePassword({ currentPassword, password, rePassword });
      setMessage(result.message || "Your password has been changed.");
      setCurrentPassword("");
      setPassword("");
      setRePassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not change password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-pink-50/50 px-4 py-12">
      <section className="w-full max-w-lg rounded-3xl border border-pink-100 bg-white p-8 shadow-xl shadow-pink-100/50">
        <p className="mb-2 text-center text-xs font-bold uppercase tracking-[0.25em] text-pink-500">Account security</p>
        <h1 className="mb-8 text-center text-3xl font-bold text-gray-900">Change password</h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          {fields.map(({ label, value, onChange, autoComplete }) => (
            <label key={label} className="block text-sm font-semibold text-gray-700">
              {label}
              <input
                type="password"
                value={value as string}
                onChange={(event) => onChange(event.target.value)}
                required
                minLength={6}
                autoComplete={autoComplete}
                className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
              />
            </label>
          ))}
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}
          {message && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p>}
          <button disabled={loading} className="w-full rounded-xl bg-pink-500 py-3 font-semibold text-white hover:bg-pink-600 disabled:opacity-50">
            {loading ? "Saving…" : "Update password"}
          </button>
        </form>
      </section>
    </main>
  );
}
