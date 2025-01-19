import Link from 'next/link'

export default function Navbar() {
  return (
    <nav>
      <Link href="/signin">Sign In</Link>
      <Link href="/signup">Sign Up</Link>
    </nav>
  )
}