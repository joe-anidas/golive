"use client"

import Link from "next/link"
import { Github } from "lucide-react"

export default function Navbar() {
  return (
    <header className="w-full border-b border-gray-200 px-6 bg-white">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Github size={24} className="text-gray-700" />
          <span className="text-xl font-bold text-gray-900">GitHub Repo Browser</span>
        </Link>
      </div>
    </header>
  )
}

