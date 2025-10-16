import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Code2, Rocket, Globe, Database, Link as LinkIcon, Eye } from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <section className="relative h-screen flex items-center justify-center text-center">
          <div className="absolute inset-0 z-0">
            <div className="w-full h-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 opacity-90"></div>
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
          <div className="relative z-10 flex flex-col items-center justify-center max-w-4xl mx-auto px-4">
            <h1 className="text-7xl font-extrabold mb-8 font-prompt text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
              Go<span className="text-yellow-300">Live</span>
            </h1>
            <p className="text-2xl text-gray-200 mb-12 max-w-2xl mx-auto font-prompt drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]">
              Deploy GitHub repositories with a beautiful, modern interface. Built for ETHGlobal New Delhi Hackathon.
            </p>
            <div className="flex justify-center gap-6">
              <Button asChild className="bg-yellow-500 text-black hover:bg-yellow-400 text-lg px-8 py-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all">
                <Link href="/github" className="flex items-center gap-2">Deploy Now <Rocket size={20} /></Link>
              </Button>
              <Button asChild variant="outline" className="bg-white text-black border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all text-lg px-8 py-6">
                <Link href="/preview" className="flex items-center gap-2">View Demo <Eye size={20}/></Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100">
          <div className="container px-4 md:px-6 max-w-7xl mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-prompt">How GoLive Works</h2>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl">
                  Modern deployment pipeline from GitHub to live website in 5 simple steps
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mt-8 w-full">
                <div className="flex flex-col items-center space-y-2 border-4 border-black p-6 rounded-none bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="p-3 rounded-none bg-yellow-500 border-2 border-black">
                    <Code2 size={24} className="text-black" />
                  </div>
                  <h3 className="text-lg font-bold">GitHub Connect</h3>
                  <p className="text-gray-500 text-center text-sm">
                    Connect your GitHub repository with OAuth authentication
                  </p>
                </div>

                <div className="flex flex-col items-center space-y-2 border-4 border-black p-6 rounded-none bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="p-3 rounded-none bg-blue-500 border-2 border-black">
                    <Rocket size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold">Auto Build</h3>
                  <p className="text-gray-500 text-center text-sm">
                    Automated building using modern build tools and processes
                  </p>
                </div>

                <div className="flex flex-col items-center space-y-2 border-4 border-black p-6 rounded-none bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="p-3 rounded-none bg-green-500 border-2 border-black">
                    <Database size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold">Cloud Storage</h3>
                  <p className="text-gray-500 text-center text-sm">
                    Store build files on reliable cloud storage infrastructure
                  </p>
                </div>

                <div className="flex flex-col items-center space-y-2 border-4 border-black p-6 rounded-none bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="p-3 rounded-none bg-purple-500 border-2 border-black">
                    <LinkIcon size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold">Custom Domain</h3>
                  <p className="text-gray-500 text-center text-sm">
                    Map to custom domain names for easy access
                  </p>
                </div>

                <div className="flex flex-col items-center space-y-2 border-4 border-black p-6 rounded-none bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="p-3 rounded-none bg-red-500 border-2 border-black">
                    <Globe size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold">Live Website</h3>
                  <p className="text-gray-500 text-center text-sm">
                    Access your deployed website via custom domain
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container px-4 md:px-6 max-w-7xl mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-prompt">Why Choose GoLive?</h2>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl">
                  Built for ETHGlobal New Delhi with modern technologies
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 w-full">
                <div className="flex flex-col items-center space-y-4 border-4 border-black p-8 rounded-none bg-yellow-50 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="text-4xl">🚀</div>
                  <h3 className="text-xl font-bold">Fast Deployment</h3>
                  <p className="text-gray-600 text-center">
                    Deploy to modern cloud infrastructure with reliable uptime and performance
                  </p>
                </div>

                <div className="flex flex-col items-center space-y-4 border-4 border-black p-8 rounded-none bg-blue-50 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="text-4xl">⚡</div>
                  <h3 className="text-xl font-bold">Automated Building</h3>
                  <p className="text-gray-600 text-center">
                    Modern build system handles all processes automatically and efficiently
                  </p>
                </div>

                <div className="flex flex-col items-center space-y-4 border-4 border-black p-8 rounded-none bg-green-50 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="text-4xl">🌐</div>
                  <h3 className="text-xl font-bold">Custom Domains</h3>
                  <p className="text-gray-600 text-center">
                    Human-readable domains with easy DNS configuration
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-6 bg-black text-white">
        <div className="container px-4 md:px-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-yellow-500">GoLive</span>
              <span className="text-sm text-gray-400">ETHGlobal New Delhi 2025</span>
            </div>
            <p className="text-sm text-gray-400">© 2025 GoLive. Built for ETHGlobal New Delhi Hackathon.</p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">Powered by Next.js • GitHub • Tailwind</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

