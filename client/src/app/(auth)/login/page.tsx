'use client'

import { useActionState, useEffect } from "react"
import Link from "next/link"

import { Mail, Lock } from 'lucide-react';

import { signin } from "@/app/actions/auth"
import { useRouter } from "next/navigation";

export default function SignIn() {
  const router = useRouter();

  const [state, action] = useActionState(signin, undefined)

  useEffect(() => {
    if (state?.message) setTimeout(() => router.push("/chat"), 500)
  }, [state, router])

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-primary-50">
      <form action={action} className="bg-white p-8 rounded-lg shadow-md w-96">
        <h1 className="text-3xl font-bold mb-6 text-primary-900 text-center">Login to ChatMaster</h1>
        <div className="mb-4 relative">
          <Mail className={`absolute top-3 left-3 text-primary-600 ${state?.errors?.email && 'text-red-400'}`} size={20} />
          <input id="email" className={`w-full p-2 pl-10 border rounded text-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500 ${state?.errors?.email && 'border-red-400'}`} name="email" type="email" placeholder="Email" />
          {state?.errors?.email && <p className="p-2 text-sm text-red-400">{state.errors.email}</p>}
        </div>

        <div className="mb-6 relative">
          <Lock className="absolute top-3 left-3 text-primary-600" size={20} />
          <input id="password" className="w-full p-2 pl-10 border rounded text-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500" name="password" type="password" placeholder="Password" />
          {state?.errors?.password && <p className="p-2 text-sm text-red-400">{state.errors.password}</p>}
        </div>

        {state?.errors?.server && <p className="p-2 text-sm text-red-400">{state.errors.server}</p>}
        {state?.message && <p className="p-2 text-sm text-green-400">{state.message}</p>}

        <button type="submit" className="w-full bg-primary-600 text-white py-2 rounded hover:bg-primary-700 transition duration-300">Login</button>

        <p className="mt-4 text-center text-primary-900">
          Don&#39;t have an account? <Link href="/register" className="text-primary-600 hover:underline">Register</Link>
        </p>
      </form>
    </main>
  )
}