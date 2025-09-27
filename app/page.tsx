"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Download, Github, LogOut } from "lucide-react";

interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string;
  html_url: string;
  private: boolean;
  updated_at: string;
}

export default function Home() {
  const { data: session, status } = useSession();
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(false);
  const [downloadingRepos, setDownloadingRepos] = useState<Set<number>>(new Set());
  const [userInfo, setUserInfo] = useState<any>(null);
  const [scopeTest, setScopeTest] = useState<any>(null);

  useEffect(() => {
    if (session?.accessToken) {
      fetchRepos();
      fetchUserInfo();
    }
  }, [session]);

  const fetchUserInfo = async () => {
    if (!session?.accessToken) return;
    
    try {
      const response = await fetch(`https://api.github.com/user`, {
        headers: {
          Authorization: `Bearer ${session.accessToken}`,
          Accept: "application/vnd.github.v3+json",
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setUserInfo(data);
        console.log("User info:", data);
      }
    } catch (error) {
      console.error("Error fetching user info:", error);
    }
  };

  const testScopes = async () => {
    if (!session?.accessToken) return;
    
    try {
      const response = await fetch(`/api/github/test-scopes?accessToken=${session.accessToken}`);
      if (response.ok) {
        const data = await response.json();
        setScopeTest(data);
        console.log("Scope test results:", data);
      }
    } catch (error) {
      console.error("Error testing scopes:", error);
    }
  };

  const fetchRepos = async () => {
    if (!session?.accessToken) return;
    
    setLoading(true);
    try {
      console.log("Fetching repos with access token:", session.accessToken?.substring(0, 10) + "...");
      
      const response = await fetch(`https://api.github.com/user/repos?sort=updated&per_page=100&type=all`, {
        headers: {
          Authorization: `Bearer ${session.accessToken}`,
          Accept: "application/vnd.github.v3+json",
          'User-Agent': 'GitHub-Repo-Browser',
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log(`Fetched ${data.length} repositories`);
        console.log("Private repos:", data.filter((repo: Repository) => repo.private).length);
        console.log("Public repos:", data.filter((repo: Repository) => !repo.private).length);
        setRepos(data);
      } else {
        console.error("Failed to fetch repos:", response.status, response.statusText);
        const errorText = await response.text();
        console.error("Error details:", errorText);
        
        // Try a simpler request to see if it's a scope issue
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
        } else {
          console.error("Even simple request failed:", simpleResponse.status);
        }
      }
    } catch (error) {
      console.error("Error fetching repos:", error);
    } finally {
      setLoading(false);
    }
  };

  const downloadRepo = async (repo: Repository) => {
    setDownloadingRepos(prev => new Set(prev).add(repo.id));
    
    try {
      const [owner, repoName] = repo.full_name.split('/');
      const response = await fetch(`/api/github/download?accessToken=${session?.accessToken}&owner=${owner}&repo=${repoName}`);
      
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${repo.name}.zip`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        console.error("Failed to download repo:", response.status, response.statusText);
        alert("Failed to download repository. Please try again.");
      }
    } catch (error) {
      console.error("Error downloading repo:", error);
      alert("Error downloading repository. Please try again.");
    } finally {
      setDownloadingRepos(prev => {
        const newSet = new Set(prev);
        newSet.delete(repo.id);
        return newSet;
      });
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="text-center space-y-6">
          <Github size={64} className="mx-auto text-gray-700" />
          <h1 className="text-4xl font-bold text-gray-900">GitHub Repo Browser</h1>
          <p className="text-xl text-gray-600 max-w-md">
            Sign in with GitHub to browse and download your repositories
          </p>
          <Button 
            onClick={() => signIn("github")}
            className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 text-lg"
          >
            <Github className="mr-2" size={20} />
            Sign in with GitHub
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Github size={32} className="text-gray-700" />
              <h1 className="text-2xl font-bold text-gray-900">Your Repositories</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {session.user?.name || session.user?.email}
              </span>
              <Button 
                onClick={() => {
                  signOut({ redirect: false }).then(() => {
                    signIn("github");
                  });
                }}
                variant="outline"
                size="sm"
                className="mr-2"
              >
                Re-authenticate
              </Button>
              <Button 
                onClick={() => signOut()}
                variant="outline"
                size="sm"
              >
                <LogOut size={16} className="mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Debug Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold text-blue-900">Debug Information</h3>
            <div className="space-x-2">
              <Button onClick={testScopes} size="sm" variant="outline">
                Test Scopes
              </Button>
              <Button onClick={fetchRepos} size="sm" variant="outline">
                Retry Fetch
              </Button>
            </div>
          </div>
          <div className="text-sm text-blue-800 space-y-1">
            <p>Access Token: {session?.accessToken ? "✅ Present" : "❌ Missing"}</p>
            <p>Total Repos: {repos.length}</p>
            <p>Private Repos: {repos.filter(repo => repo.private).length}</p>
            <p>Public Repos: {repos.filter(repo => !repo.private).length}</p>
            {userInfo && <p>GitHub User: {userInfo.login} ({userInfo.name})</p>}
            {scopeTest && (
              <div className="mt-2 p-2 bg-white rounded border">
                <p><strong>OAuth Scopes:</strong> {scopeTest.scopes.join(', ') || 'None detected'}</p>
                <p><strong>User API:</strong> {scopeTest.userEndpoint.ok ? '✅' : '❌'}</p>
                <p><strong>Repos API:</strong> {scopeTest.reposEndpoint.ok ? '✅' : '❌'}</p>
                <p><strong>Private Repos Found:</strong> {scopeTest.reposEndpoint.privateRepos}</p>
              </div>
            )}
          </div>
        </div>
        
        {loading ? (
          <div className="text-center py-12">
            <div className="text-xl text-gray-600">Loading repositories...</div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <div key={repo.id} className="bg-white rounded-lg shadow-md p-6 border">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {repo.name}
                  </h3>
                  {repo.private && (
                    <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                      Private
                    </span>
                  )}
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {repo.description || "No description available"}
                </p>
                
                <div className="text-xs text-gray-500 mb-4">
                  Updated: {new Date(repo.updated_at).toLocaleDateString()}
                </div>
                
                <div className="flex space-x-2">
                  <Button
                    onClick={() => window.open(repo.html_url, '_blank')}
                    variant="outline"
                    size="sm"
                    className="flex-1"
                  >
                    <Github size={16} className="mr-2" />
                    View
                  </Button>
                  <Button
                    onClick={() => downloadRepo(repo)}
                    size="sm"
                    className="flex-1"
                    disabled={downloadingRepos.has(repo.id)}
                  >
                    <Download size={16} className="mr-2" />
                    {downloadingRepos.has(repo.id) ? "Downloading..." : "Download"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {!loading && repos.length === 0 && (
          <div className="text-center py-12">
            <Github size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No repositories found</h3>
            <p className="text-gray-600">You don't have any repositories yet.</p>
          </div>
        )}
      </main>
    </div>
  );
}

