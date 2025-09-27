"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Github, ArrowLeft, Rocket, Database, Globe, CheckCircle } from "lucide-react";

// Mock repositories for UI demonstration
const mockRepos = [
  {
    id: 1,
    name: "my-portfolio",
    full_name: "user/my-portfolio",
    description: "Personal portfolio website built with React and Tailwind CSS",
    private: false,
    language: "JavaScript",
    updated_at: "2024-01-15T10:30:00Z",
    stars: 42,
    forks: 8
  },
  {
    id: 2,
    name: "ecommerce-app",
    full_name: "user/ecommerce-app",
    description: "Full-stack e-commerce application with Next.js and Stripe integration",
    private: false,
    language: "TypeScript",
    updated_at: "2024-01-12T14:20:00Z",
    stars: 128,
    forks: 23
  },
  {
    id: 3,
    name: "blockchain-voting",
    full_name: "user/blockchain-voting",
    description: "Decentralized voting system built on Ethereum with Solidity smart contracts",
    private: true,
    language: "Solidity",
    updated_at: "2024-01-10T09:15:00Z",
    stars: 67,
    forks: 12
  },
  {
    id: 4,
    name: "ai-chatbot",
    full_name: "user/ai-chatbot",
    description: "AI-powered chatbot using OpenAI GPT-4 and Python Flask backend",
    private: false,
    language: "Python",
    updated_at: "2024-01-08T16:45:00Z",
    stars: 89,
    forks: 19
  },
  {
    id: 5,
    name: "mobile-fitness-app",
    full_name: "user/mobile-fitness-app",
    description: "React Native fitness tracking app with workout plans and progress tracking",
    private: true,
    language: "JavaScript",
    updated_at: "2024-01-05T11:30:00Z",
    stars: 34,
    forks: 6
  }
];

export default function GitHubPage() {
  const [selectedRepo, setSelectedRepo] = useState<any>(null);
  const [deploymentStep, setDeploymentStep] = useState(0);
  const [isDeploying, setIsDeploying] = useState(false);

  const handleRepoSelect = (repo: any) => {
    setSelectedRepo(repo);
    setDeploymentStep(0);
    setIsDeploying(false);
  };

  const handleDeploy = () => {
    if (!selectedRepo) return;

    setIsDeploying(true);
    setDeploymentStep(1);

    // Simulate deployment steps
    const steps = [
      { delay: 1000, step: 2, message: "Downloading repository..." },
      { delay: 2000, step: 3, message: "Building with Fluence..." },
      { delay: 3000, step: 4, message: "Uploading to Walrus..." },
      { delay: 4000, step: 5, message: "Configuring ENS..." },
      { delay: 5000, step: 6, message: "Deployment complete!" }
    ];

    steps.forEach(({ delay, step, message }) => {
      setTimeout(() => {
        setDeploymentStep(step);
        if (step === 6) {
          setIsDeploying(false);
        }
      }, delay);
    });
  };

  const getLanguageColor = (language: string) => {
    const colors: { [key: string]: string } = {
      JavaScript: "bg-yellow-100 text-yellow-800",
      TypeScript: "bg-blue-100 text-blue-800",
      Python: "bg-green-100 text-green-800",
      Solidity: "bg-purple-100 text-purple-800",
      React: "bg-cyan-100 text-cyan-800"
    };
    return colors[language] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="w-full border-b-4 border-black px-6 bg-white">
        <div className="container flex h-16 items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors">
              <ArrowLeft size={20} />
              Back to Home
            </Link>
            <div className="h-6 w-px bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <span className="text-2xl text-yellow-500 font-extrabold">GoLive</span>
              <span className="text-sm text-gray-500">Deploy</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Repository Selection */}
          <div className="lg:col-span-2">
            <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6">
              <div className="flex items-center gap-3 mb-6">
                <Github size={24} className="text-black" />
                <h1 className="text-2xl font-bold">Select Repository to Deploy</h1>
              </div>

              <div className="grid gap-4">
                {mockRepos.map((repo) => (
                  <div
                    key={repo.id}
                    onClick={() => handleRepoSelect(repo)}
                    className={`p-4 border-2 border-black cursor-pointer transition-all ${selectedRepo?.id === repo.id
                      ? 'bg-yellow-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white hover:bg-gray-50 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                      }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold text-black">{repo.name}</h3>
                        {repo.private && (
                          <span className="px-2 py-1 text-xs bg-red-100 text-red-800 border border-red-300 font-bold">
                            PRIVATE
                          </span>
                        )}
                        <span className={`px-2 py-1 text-xs border font-bold ${getLanguageColor(repo.language)}`}>
                          {repo.language}
                        </span>
                      </div>
                      {selectedRepo?.id === repo.id && (
                        <CheckCircle size={20} className="text-green-600" />
                      )}
                    </div>

                    <p className="text-gray-700 text-sm mb-3">
                      {repo.description}
                    </p>

                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
                      <div className="flex items-center gap-4">
                        <span>⭐ {repo.stars}</span>
                        <span>🍴 {repo.forks}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Deployment Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 sticky top-8">
              <h2 className="text-xl font-bold mb-6">Deployment Pipeline</h2>

              {!selectedRepo ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">👈</div>
                  <p className="text-gray-600">Select a repository to start deployment</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Selected Repository */}
                  <div className="bg-yellow-50 border-2 border-yellow-300 p-4">
                    <h3 className="font-bold text-black mb-2">Selected Repository</h3>
                    <p className="text-sm text-gray-700">{selectedRepo.full_name}</p>
                    <p className="text-xs text-gray-500 mt-1">{selectedRepo.description}</p>
                  </div>

                  {/* Deployment Steps */}
                  <div className="space-y-3">
                    <h3 className="font-bold text-black">Deployment Steps</h3>

                    <div className={`flex items-center gap-3 p-3 border-2 ${deploymentStep >= 2 ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}>
                      <Github size={16} className={deploymentStep >= 2 ? 'text-green-600' : 'text-gray-400'} />
                      <span className={`text-sm ${deploymentStep >= 2 ? 'text-green-800 font-bold' : 'text-gray-600'}`}>
                        Download Repository
                      </span>
                      {deploymentStep >= 2 && <CheckCircle size={16} className="text-green-600 ml-auto" />}
                    </div>

                    <div className={`flex items-center gap-3 p-3 border-2 ${deploymentStep >= 3 ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}>
                      <Rocket size={16} className={deploymentStep >= 3 ? 'text-green-600' : 'text-gray-400'} />
                      <span className={`text-sm ${deploymentStep >= 3 ? 'text-green-800 font-bold' : 'text-gray-600'}`}>
                        Build with Fluence
                      </span>
                      {deploymentStep >= 3 && <CheckCircle size={16} className="text-green-600 ml-auto" />}
                    </div>

                    <div className={`flex items-center gap-3 p-3 border-2 ${deploymentStep >= 4 ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}>
                      <Database size={16} className={deploymentStep >= 4 ? 'text-green-600' : 'text-gray-400'} />
                      <span className={`text-sm ${deploymentStep >= 4 ? 'text-green-800 font-bold' : 'text-gray-600'}`}>
                        Store on Walrus
                      </span>
                      {deploymentStep >= 4 && <CheckCircle size={16} className="text-green-600 ml-auto" />}
                    </div>

                    <div className={`flex items-center gap-3 p-3 border-2 ${deploymentStep >= 5 ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}>
                      <Globe size={16} className={deploymentStep >= 5 ? 'text-green-600' : 'text-gray-400'} />
                      <span className={`text-sm ${deploymentStep >= 5 ? 'text-green-800 font-bold' : 'text-gray-600'}`}>
                        Configure ENS
                      </span>
                      {deploymentStep >= 5 && <CheckCircle size={16} className="text-green-600 ml-auto" />}
                    </div>
                  </div>

                  {/* Deploy Button */}
                  {deploymentStep < 6 ? (
                    <Button
                      onClick={handleDeploy}
                      disabled={isDeploying}
                      className="w-full bg-yellow-500 text-black hover:bg-yellow-400 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all font-bold py-3"
                    >
                      {isDeploying ? (
                        <div className="flex items-center gap-2">
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-black border-t-transparent"></div>
                          Deploying...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Rocket size={16} />
                          Deploy to GoLive
                        </div>
                      )}
                    </Button>
                  ) : (
                    <div className="space-y-3">
                      <div className="bg-green-100 border-2 border-green-500 p-4 text-center">
                        <CheckCircle size={24} className="text-green-600 mx-auto mb-2" />
                        <p className="font-bold text-green-800">Deployment Successful!</p>
                        <p className="text-sm text-green-700 mt-1">
                          Your site is now live on the decentralized web
                        </p>
                      </div>

                      <Button asChild className="w-full bg-green-500 text-white hover:bg-green-400 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all font-bold py-3">
                        <Link href="/preview" className="flex items-center gap-2 justify-center">
                          <Globe size={16} />
                          View Live Site
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}