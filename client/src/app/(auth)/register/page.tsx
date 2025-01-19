"use client";

import { useActionState, useEffect } from "react";
import Link from "next/link";
import { Mail, Lock } from "lucide-react";

import { register } from "@/app/actions/auth";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();

  const [state, action] = useActionState(register, undefined);

  useEffect(() => {
    if (state?.message) setTimeout(() => router.push("/chat"), 500)
  }, [state, router])

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-primary-50">
      <form action={action} className="bg-white p-8 rounded-lg shadow-md w-96">
        <h1 className="text-3xl font-bold mb-6 text-primary-900 text-center">
          Register for ChatMaster
        </h1>
        <div className="mb-4 relative">
          <Mail className={`absolute top-3 left-3 text-primary-600 ${state?.errors?.email && 'text-red-400'}`} size={20} />
          <input
            id="email"
            className={`w-full p-2 pl-10 border rounded text-primary-700 ${state?.errors?.email && 'border-red-400'}`}
            name="email"
            type="email"
            placeholder="Email"
          />
          {state?.errors?.email && <p className="p-2 text-sm text-red-400">{state.errors.email}</p>}
        </div>

        <div className="mb-4 relative">
          <Lock className={`absolute top-3 left-3 text-primary-600 ${(state?.errors?.password || state?.errors?.confirmPassword) && 'text-red-400'}`} size={20} />
          <input
            id="password"
            className={`w-full p-2 pl-10 border rounded text-primary-700 ${(state?.errors?.password || state?.errors?.confirmPassword) && 'border-red-400'}`}
            name="password"
            type="password"
            placeholder="Password"
          />
          {state?.errors?.password && (
            <div className="text-sm text-red-400 p-2">
              <p>Password must:</p>
              <ul>
                {state.errors.password.map((error) => (
                  <li key={error}>- {error}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mb-4 relative">
          <Lock className={`absolute top-3 left-3 text-primary-600 ${state?.errors?.confirmPassword && 'text-red-400'}`} size={20} />
          <input
            id="confirm-password"
            className={`w-full p-2 pl-10 border rounded text-primary-700 ${state?.errors?.confirmPassword && 'border-red-400'}`}
            name="confirm-password"
            type="password"
            placeholder="Confirm Password"
          />
          {state?.errors?.confirmPassword && <p className="p-2 text-sm text-red-400">{state.errors.confirmPassword}</p>}
        </div>

        {state?.errors?.server && <p className="p-2 text-sm text-red-400">{state.errors.server}</p>}
        {state?.message && <p className="p-2 text-sm text-green-400">{state.message}</p>}

        <button
          type="submit"
          className="w-full bg-primary-600 text-white py-2 rounded hover:bg-primary-700 transition duration-300"
        >
          Join
        </button>
        <p className="mt-4 text-center text-primary-900">
          Already have an account?{" "}
          <Link href="/login" className="text-primary-600 hover:underline">
            Sign In
          </Link>
        </p>
      </form>
    </main>
  );
}
