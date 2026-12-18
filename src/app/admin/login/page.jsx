"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ApiError } from "@/lib/api-client.js";
import { useAdminAuth } from "@/lib/admin-auth.js";
import { Button, Input, Label } from "@/components/admin/ui.jsx";

export default function AdminLoginPage() {
  const router = useRouter();
  const { user, loading, login } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.replace("/admin/dashboard");
    }
  }, [loading, user, router]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      router.replace("/admin/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Sign-in failed. Please check your credentials.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-[#FAF9F5] px-4 font-sans text-neutral-900">
      <div className="w-full max-w-sm bg-white border border-[#DCE2EE] border-t-4 border-t-[#123175] rounded-lg p-8 shadow-md">
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex flex-col items-center gap-2 group">
            <img src="/images/jonotar-odhikar-logo.png" alt="জনতার অধিকার" className="h-20 w-20 object-contain drop-shadow-sm" />
            <span className="font-display-bn text-xl font-black text-[#0B1F4D]">জনতার অধিকার</span>
          </Link>
          <p className="mt-1 text-xs font-semibold text-[#9A6F18]">jonotarodhikar.com · Editorial Desk</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="editor@jonotarodhikar.com"
              required
              autoComplete="email"
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
          </div>
          {error && <p className="text-sm text-red-600 bg-red-50 p-2 rounded border border-red-200">{error}</p>}
          <Button type="submit" className="w-full bg-[#123175] hover:bg-[#0B1F4D]" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign In"}
          </Button>
          <p className="text-sm text-center text-neutral-500 pt-2">
            New to the newsroom?{" "}
            <Link href="/admin/signup" className="text-[#123175] font-semibold underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
