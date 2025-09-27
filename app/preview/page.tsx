"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Globe, ExternalLink, Copy, CheckCircle, Share2, Download } from "lucide-react";

export default function PreviewPage() {
  const [copied, setCopied] = useState(false);
  const [selectedSite, setSelectedSite] = useState(0);

  // Mock deployed sites
  const deployedSites = [
    {
      id: 1,
      name: "my-portfolio",
      url: "https://my-portfolio.golive.eth",
      ensName: "my-portfolio.golive.eth",
      description: "Personal portfolio website",
      deployedAt: "2024-01-15T10:30:00Z",
      status: "live",
      previewUrl: "https://portfolio-demo.vercel.app"
    },
    {
      id: 2,
      name: "ecommerce-app",
      url: "https://ecommerce-app.golive.eth",
      ensName: "ecommerce-app.golive.eth",
      description: "E-commerce application",
      deployedAt: "2024-01-12T14:20:00Z",
      status: "live",
      previewUrl: "https://ecommerce-demo.vercel.app"
    },
    {
      id: 3,
      name: "ai-chatbot",
      url: "https://ai-chatbot.golive.eth",
      ensName: "ai-chatbot.golive.eth",
      description: "AI-powered chatbot",
      deployedAt: "2024-01-08T16:45:00Z",
      status: "live",
      previewUrl: "https://chatbot-demo.vercel.app"
    }
  ];

  const currentSite = deployedSites[selectedSite];

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(currentSite.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${currentSite.name} - GoLive`,
        text: `Check out my decentralized website: ${currentSite.description}`,
        url: currentSite.url,
      });
    } else {
      handleCopyUrl();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="w-full border-b-4 border-black px-6 bg-white">
        <div className="container flex h-16 items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Link href="/github" className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors">
              <ArrowLeft size={20} />
              Back to Deploy
            </Link>
            <div className="h-6 w-px bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <span className="text-2xl text-yellow-500 font-extrabold">GoLive</span>
              <span className="text-sm text-gray-500">Preview</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={handleShare}
              variant="outline"
              size="sm"
              className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            >
              <Share2 size={16} className="mr-2" />
              Share
            </Button>
            <Button
              onClick={handleCopyUrl}
              variant="outline"
              size="sm"
              className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            >
              {copied ? <CheckCircle size={16} className="mr-2" /> : <Copy size={16} className="mr-2" />}
              {copied ? "Copied!" : "Copy URL"}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Site Selector */}
          <div className="lg:col-span-1">
            <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6">
              <h2 className="text-xl font-bold mb-6">Your Deployed Sites</h2>
              
              <div className="space-y-3">
                {deployedSites.map((site, index) => (
                  <div
                    key={site.id}
                    onClick={() => setSelectedSite(index)}
                    className={`p-3 border-2 border-black cursor-pointer transition-all ${
                      selectedSite === index
                        ? 'bg-yellow-100 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                        : 'bg-white hover:bg-gray-50 hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-sm">{site.name}</h3>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-xs text-green-600 font-bold">LIVE</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">{site.description}</p>
                    <p className="text-xs text-gray-500">
                      Deployed {new Date(site.deployedAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>

              <Button asChild className="w-full mt-6 bg-yellow-500 text-black hover:bg-yellow-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold">
                <Link href="/github" className="flex items-center gap-2 justify-center">
                  <Globe size={16} />
                  Deploy New Site
                </Link>
              </Button>
            </div>
          </div>

          {/* Preview Area */}
          <div className="lg:col-span-3">
            <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6">
              {/* Site Info */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-black">{currentSite.name}</h1>
                  <p className="text-gray-600">{currentSite.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-sm font-bold text-green-600">LIVE ON DECENTRALIZED WEB</span>
                </div>
              </div>

              {/* URL Bar */}
              <div className="bg-gray-100 border-2 border-black p-4 mb-6">
                <div className="flex items-center gap-3">
                  <Globe size={20} className="text-gray-600" />
                  <div className="flex-1 bg-white border border-gray-300 px-3 py-2 font-mono text-sm">
                    {currentSite.url}
                  </div>
                  <Button
                    onClick={() => window.open(currentSite.url, '_blank')}
                    size="sm"
                    className="bg-blue-500 text-white hover:bg-blue-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
                  >
                    <ExternalLink size={16} />
                  </Button>
                </div>
              </div>

              {/* Deployment Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-green-50 border-2 border-green-300 p-4">
                  <h3 className="font-bold text-green-800 mb-2">✅ Fluence Build</h3>
                  <p className="text-sm text-green-700">Successfully built and optimized</p>
                </div>
                <div className="bg-blue-50 border-2 border-blue-300 p-4">
                  <h3 className="font-bold text-blue-800 mb-2">💾 Walrus Storage</h3>
                  <p className="text-sm text-blue-700">Files stored on decentralized network</p>
                </div>
                <div className="bg-purple-50 border-2 border-purple-300 p-4">
                  <h3 className="font-bold text-purple-800 mb-2">🌐 ENS Domain</h3>
                  <p className="text-sm text-purple-700">{currentSite.ensName}</p>
                </div>
              </div>

              {/* Website Preview */}
              <div className="border-4 border-black bg-white">
                <div className="bg-gray-200 border-b-2 border-black p-3 flex items-center gap-3">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex-1 bg-white border border-gray-300 px-3 py-1 text-sm font-mono">
                    {currentSite.url}
                  </div>
                </div>
                
                <div className="relative">
                  <iframe
                    src={currentSite.previewUrl}
                    className="w-full h-96 border-0"
                    title={`Preview of ${currentSite.name}`}
                    sandbox="allow-scripts allow-same-origin"
                  />
                  
                  {/* Overlay for demo purposes */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                  
                  {/* Demo Badge */}
                  <div className="absolute top-4 right-4 bg-yellow-500 text-black px-3 py-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold text-sm">
                    LIVE PREVIEW
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-6">
                <Button
                  onClick={() => window.open(currentSite.url, '_blank')}
                  className="flex-1 bg-green-500 text-white hover:bg-green-400 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all font-bold py-3"
                >
                  <ExternalLink size={16} className="mr-2" />
                  Open Live Site
                </Button>
                
                <Button
                  onClick={handleShare}
                  variant="outline"
                  className="flex-1 bg-white text-black border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all font-bold py-3"
                >
                  <Share2 size={16} className="mr-2" />
                  Share Site
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}