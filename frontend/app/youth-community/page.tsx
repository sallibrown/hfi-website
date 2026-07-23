"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

export default function YouthCommunityPage() {
  const { user, login, register, logout } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isMinor, setIsMinor] = useState(false);
  const [parentalConsent, setParentalConsent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        if (isMinor && !parentalConsent) {
          setError("Parental consent is required for users under 18.");
          setLoading(false);
          return;
        }
        await register(fullName, email, password, isMinor, parentalConsent);
      }
    } catch (err) {
      setError("Something went wrong. Please check your details and try again.");
    } finally {
      setLoading(false);
    }
  }

  if (user) {
    return (
      <div className="container-hfi py-16 max-w-lg">
        <h1 className="font-display text-3xl font-semibold text-hfi-green-700 mb-4">Welcome back, {user.fullName}</h1>
        <p className="text-gray-600 mb-8">
          The full Youth Community experience — learning paths, quizzes, certificates, and peer discussion — is a
          Phase 2 feature. Your account is ready for when it launches.
        </p>
        <button onClick={logout} className="btn-outline">Log out</button>
      </div>
    );
  }

  return (
    <div className="container-hfi py-16 max-w-md">
      <p className="text-hfi-orange-500 font-semibold text-sm uppercase tracking-wide mb-2">Youth Community</p>
      <h1 className="font-display text-4xl font-semibold text-hfi-green-700 mb-4">
        {mode === "login" ? "Log in" : "Create your account"}
      </h1>
      <p className="text-gray-600 mb-8 text-sm">
        Track your learning progress, earn certificates, and join peer discussions (Phase 2 features roll out soon).
      </p>

      <div className="flex gap-2 mb-6">
        <button onClick={() => setMode("login")} className={mode === "login" ? "btn-primary text-sm" : "btn-outline text-sm"}>Log in</button>
        <button onClick={() => setMode("register")} className={mode === "register" ? "btn-primary text-sm" : "btn-outline text-sm"}>Register</button>
      </div>

      <form onSubmit={handleSubmit} className="card-hfi p-6 space-y-4">
        {mode === "register" && (
          <input required placeholder="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />
        )}
        <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />
        <input required type="password" minLength={8} placeholder="Password (min. 8 characters)" value={password} onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-gray-300 p-3 focus-ring" />

        {mode === "register" && (
          <>
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" checked={isMinor} onChange={(e) => setIsMinor(e.target.checked)} />
              I am under 18 years old
            </label>
            {isMinor && (
              <label className="flex items-start gap-2 text-sm text-gray-600 bg-hfi-blue-50 p-3 rounded-lg">
                <input type="checkbox" checked={parentalConsent} onChange={(e) => setParentalConsent(e.target.checked)} className="mt-0.5" />
                I confirm a parent or guardian has given consent for me to create this account
              </label>
            )}
          </>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
        </button>
        {error && <p className="text-hfi-orange-500 text-sm">{error}</p>}
      </form>
    </div>
  );
}
