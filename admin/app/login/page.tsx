"use client";

import { Eye, EyeOff, Gem, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { login } from "./actions";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button className="btn-gold w-full py-3" disabled={pending}>
      {pending ? "Opening the vault…" : "Sign in"}
    </button>
  );
}

export default function LoginPage() {
  const [state, action] = useFormState(login, { error: "" });
  const [show, setShow] = useState(false);
  // Controlled, so a failed attempt does not clear it.
  const [email, setEmail] = useState("");

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-amber-950 p-4">
      <div aria-hidden className="absolute left-[12%] top-[18%] h-24 w-24 animate-float rounded-full bg-amber-400/20 blur-xl" />
      <div aria-hidden className="absolute bottom-[15%] right-[14%] h-40 w-40 animate-float rounded-full bg-yellow-300/10 blur-2xl [animation-delay:1.5s]" />

      <form action={action} className="relative w-full max-w-sm animate-rise overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="gold-bar h-1.5" />
        <div className="space-y-5 p-8">
          <div className="text-center">
            <span className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 text-white shadow-lg shadow-amber-200">
              <Gem className="h-8 w-8" />
            </span>
            <h1 className="font-display text-2xl font-bold">Viraj Jewellers</h1>
            <p className="text-sm text-gray-500">Admin panel</p>
          </div>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-gray-700">Email</span>
            <span className="relative block">
              <Mail className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input name="email" type="email" className="input pl-9" value={email} onChange={(e) => setEmail(e.target.value)} autoFocus required autoComplete="username" />
            </span>
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-gray-700">Password</span>
            <span className="relative block">
              <Lock className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input name="password" type={show ? "text" : "password"} className="input px-9" required autoComplete="current-password" />
              <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-2.5 text-gray-400 hover:text-amber-600">
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </span>
          </label>

          {state?.error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>}
          <Submit />
        </div>
      </form>
    </main>
  );
}
