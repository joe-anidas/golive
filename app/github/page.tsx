"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Github, ArrowLeft, Rocket, Database, Globe, CheckCircle, LogOut } from "lucide-react";

interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string;
  html_url: string;
  private: boolean;
  updated_at: string;
  language?: string;
  stargazers_count?: number;
  forks_count?: number;
}

export default function GitHubPage() {
  const { data: session, status } = useSession();
  const [repos, setRepos] = useState<Repository[]>([]);
  const [selectedRepo, setSelectedRepo] = useState<Repository | null>(null);
  const [deploymentStep, setDeploymentStep] = useState(0);
  const [isDeploying, setIsDeploying] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session?.accessToken) {
      fetchRepos();
    } else {
      // Clear state when session is lost
      setRepos([]);
      setSelectedRepo(null);
      setDeploymentStep(0);
      setIsDeploying(false);
    }
  }, [session]);

  const fetchRepos = async () => {
    if (!session?.accessToken) return;

    setLoading(true);
    try {
      console.log("Fetching repos with access token:", session.accessToken?.substring(0, 10) + "...");

      const response = await fetch(`https://api.github.com/user/repos?sort=updated&per_page=100&type=all`, {
        headers: {
          Authorization: `Bearer ${session.accessToken}`,
          Accept: "application/vnd.github.v3+json",
          'User-Agent': 'GoLive-App',
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log(`Fetched ${data.length} repositories`);
        setRepos(data);
      } else {
        console.error("Failed to fetch repos:", response.status, response.statusText);
        // Try a simpler request
        const simpleResponse = await fetch(`https://api.github.com/user/repos`, {
          headers: {
            Authorization: `Bearer ${session.accessToken}`,
            Accept: "application/vnd.github.v3+json",
          },
        });

        if (simpleResponse.ok) {
          const simpleData = await simpleResponse.json();
          console.log("Simple request worked, got", simpleData.length, "repos");
          setRepos(simpleData);
        }
      }
    } catch (error) {
      console.error("Error fetching repos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRepoSelect = (repo: Repository) => {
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
      { delay: 1000, step: 2 },
      { delay: 2000, step: 3 },
      { delay: 3000, step: 4 },
      { delay: 4000, step: 5 },
      { delay: 5000, step: 6 }
    ];

    steps.forEach(({ delay, step }) => {
      setTimeout(() => {
        setDeploymentStep(step);
        if (step === 6) {
          setIsDeploying(false);
        }
      }, delay);
    });
  };

  const testGitHubScopes = async () => {
    if (!session?.accessToken) return;
    
    try {
      // Test user endpoint
      const userResponse = await fetch('https://api.github.com/user', {
        headers: {
          'Authorization': `Bearer ${session.accessToken}`,
          'Accept': 'application/vnd.github.v3+json',
        },
      });
      
      // Test rate limit to see scopes
      const rateLimitResponse = await fetch('https://api.github.com/rate_limit', {
        headers: {
          'Authorization': `Bearer ${session.accessToken}`,
          'Accept': 'application/vnd.github.v3+json',
        },
      });
      
      console.log('User API Status:', userResponse.status);
      console.log('Rate Limit API Status:', rateLimitResponse.status);
      
      if (userResponse.ok) {
        const userData = await userResponse.json();
        console.log('User Data:', userData);
      }
      
      // Check response headers for scopes
      const scopes = rateLimitResponse.headers.get('x-oauth-scopes');
      console.log('OAuth Scopes:', scopes);
      alert(`OAuth Scopes: ${scopes || 'None detected'}`);
      
    } catch (error) {
      console.error('Error testing GitHub API:', error);
    }
  };

  const handleSignOut = async () => {
    // Clear all state before signing out
    setRepos([]);
    setSelectedRepo(null);
    setDeploymentStep(0);
    setIsDeploying(false);
    setLoading(false);

    // Sign out and redirect back to this page
    await signOut({ callbackUrl: '/github' });
  };

  const getLanguageColor = (language?: string) => {
    if (!language) return "bg-gray-100 text-gray-800";

    const colors: { [key: string]: string } = {
      JavaScript: "bg-yellow-100 text-yellow-800",
      TypeScript: "bg-blue-100 text-blue-800",
      Python: "bg-green-100 text-green-800",
      Vue: "bg-purple-100 text-purple-800",
      React: "bg-cyan-100 text-cyan-800",
      Java: "bg-orange-100 text-orange-800",
      "C++": "bg-red-100 text-red-800",
      Go: "bg-indigo-100 text-indigo-800",
      Rust: "bg-amber-100 text-amber-800"
    };
    return colors[language] || "bg-gray-100 text-gray-800";
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-black border-t-transparent mx-auto mb-4"></div>
          <p className="text-xl font-bold">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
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

        <main className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4">
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 text-center max-w-md">
            <div className="text-6xl mb-6">🔐</div>
            <h1 className="text-3xl font-bold text-black mb-4">Connect with GitHub</h1>
            <p className="text-gray-600 mb-6">
              Sign in with your GitHub account to access your repositories and deploy them with GoLive
            </p>
            <Button
              onClick={() => signIn("github", { callbackUrl: '/github' })}
              className="w-full bg-yellow-500 text-black hover:bg-yellow-400 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all font-bold py-3"
            >
              <Github className="mr-2" size={20} />
              Continue with GitHub
            </Button>
          </div>
        </main>
      </div>
    );
  }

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
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <img
                src={session.user?.image || 'https://github.com/github.png'}
                alt={session.user?.name || 'User'}
                className="w-8 h-8 rounded-full border-2 border-black"
              />
              <span className="text-sm font-bold text-gray-700">
                {session.user?.name || session.user?.email}
              </span>
            </div>
            <Button
              onClick={testGitHubScopes}
              variant="outline"
              size="sm"
              className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            >
              Test Scopes
            </Button>
            <Button
              onClick={handleSignOut}
              variant="outline"
              size="sm"
              className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            >
              <LogOut size={16} className="mr-2" />
              Sign Out
            </Button>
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
                {loading && (
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-black border-t-transparent"></div>
                )}
              </div>
              
              {/* Debug Info */}
              {repos.length > 0 && (
                <div className="bg-blue-50 border-2 border-blue-300 p-4 mb-6 text-sm">
                  <h3 className="font-bold text-blue-900 mb-2">Repository Stats</h3>
                  <div className="grid grid-cols-2 gap-4 text-blue-800">
                    <div>Total Repos: <span className="font-bold">{repos.length}</span></div>
                    <div>Private Repos: <span className="font-bold">{repos.filter(repo => repo.private).length}</span></div>
                    <div>Public Repos: <span className="font-bold">{repos.filter(repo => !repo.private).length}</span></div>
                    <div>Access Token: <span className="font-bold">{session?.accessToken ? '✅ Present' : '❌ Missing'}</span></div>
                  </div>
                </div>
              )}

              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-black border-t-transparent mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading your repositories...</p>
                </div>
              ) : repos.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-4xl mb-4">📁</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">No repositories found</h3>
                  <p className="text-gray-600 mb-4">You don't have any repositories yet.</p>
                  <div className="space-y-3">
                    <Button onClick={fetchRepos} className="bg-yellow-500 text-black hover:bg-yellow-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold">
                      Retry Fetch Repositories
                    </Button>
                    <div className="text-sm text-gray-600">
                      <p>If you don't see private repositories:</p>
                      <p>1. Make sure you granted access to private repos during GitHub login</p>
                      <p>2. Try signing out and signing back in</p>
                      <p>3. Check that your GitHub OAuth app has the correct scopes</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid gap-4">
                  {repos.map((repo) => (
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
                          {repo.language && (
                            <span className={`px-2 py-1 text-xs border font-bold ${getLanguageColor(repo.language)}`}>
                              {repo.language}
                            </span>
                          )}
                        </div>
                        {selectedRepo?.id === repo.id && (
                          <CheckCircle size={20} className="text-green-600" />
                        )}
                      </div>

                      <p className="text-gray-700 text-sm mb-3">
                        {repo.description || "No description available"}
                      </p>

                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
                        <div className="flex items-center gap-4">
                          {repo.stargazers_count !== undefined && <span>⭐ {repo.stargazers_count}</span>}
                          {repo.forks_count !== undefined && <span>🍴 {repo.forks_count}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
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
