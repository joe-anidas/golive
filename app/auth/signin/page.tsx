"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";

export default function SignIn() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md text-center space-y-6">
        <div>
          <Github size={64} className="mx-auto text-gray-700 mb-4" />
          <h1 className="text-3xl font-bold text-gray-900">Sign in to GitHub Repo Browser</h1>
          <p className="text-gray-600 mt-2">
            Connect with GitHub to browse and download your repositories
          </p>
        </div>
        <Button 
          onClick={() => signIn("github", { callbackUrl: "/" })}
          className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 text-lg w-full"
        >
          <Github className="mr-2" size={20} />
          Sign in with GitHub
        </Button>
      </div>
    </div>
  );
} 