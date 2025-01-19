import "@/app/lib/envConfig.ts";

import { validateEmail } from '@/app/actions/auth';
import { redirect } from 'next/navigation';

 
type VerifyProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}
export default async function Verify({ searchParams }: VerifyProps) {
  const params = await searchParams;
  const token = params["token"] as string

  const res = await validateEmail(token)
  if (!res) redirect("/")

  return (
    <main><p>{res?.error}</p></main>
  )
}