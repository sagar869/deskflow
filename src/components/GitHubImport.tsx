import React, { useState, useEffect } from 'react';
import { Github, Link, Key, RefreshCw, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

export const GitHubImport: React.FC = () => {
  const { addTask, updateTask, tasks, selectedProjectId, setProjectCommits } = useTasks();
  const [repoUrl, setRepoUrl] = useState('');
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Load saved settings from localStorage
  useEffect(() => {
    const savedUrl = localStorage.getItem(`gh-repo-${selectedProjectId}`);
    const savedToken = localStorage.getItem('gh-token');
    if (savedUrl) setRepoUrl(savedUrl);
    if (savedToken) setToken(savedToken);
  }, [selectedProjectId]);

  const parseRepo = (url: string) => {
    const regex = /github\.com\/([^/]+)\/([^/]+)/;
    const match = url.match(regex);
    if (match) {
      return { owner: match[1], repo: match[2].replace('.git', '') };
    }
    return null;
  };

  const handleSync = async () => {
    const repoInfo = parseRepo(repoUrl);
    if (!repoInfo) {
      setStatus({ type: 'error', message: 'Invalid GitHub URL format.' });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      localStorage.setItem(`gh-repo-${selectedProjectId}`, repoUrl);
      localStorage.setItem('gh-token', token);

      const response = await fetch(`https://api.github.com/repos/${repoInfo.owner}/${repoInfo.repo}/issues?state=all&per_page=100`, {
        headers: token ? {
          'Authorization': `token ${token}`,
          'Accept': 'application.vnd.github.v3+json'
        } : {
          'Accept': 'application.vnd.github.v3+json'
        }
      });

      if (!response.ok) {
        throw new Error(`GitHub API Error: ${response.statusText}`);
      }

      const issues = await response.json();
      
      // 2. Fetch Commits
      const commitsResponse = await fetch(`https://api.github.com/repos/${repoInfo.owner}/${repoInfo.repo}/commits?per_page=100`, {
        headers: token ? {
          'Authorization': `token ${token}`,
          'Accept': 'application.vnd.github.v3+json'
        } : {
          'Accept': 'application.vnd.github.v3+json'
        }
      });

      let commitsData = [];
      if (commitsResponse.ok) {
        const rawCommits = await commitsResponse.json();
        if (Array.isArray(rawCommits)) {
          commitsData = rawCommits;
          
          // Save all commits to project history
          const allCommits = rawCommits.map((c: any) => ({
            id: c.sha,
            message: c.commit.message,
            author: c.commit.author.name,
            date: new Date(c.commit.author.date).toLocaleDateString(),
            url: c.html_url,
            sha: c.sha
          }));
          setProjectCommits(allCommits);
        }
      }

      // Filter out pull requests (GitHub API returns PRs in issues endpoint)
      const filteredIssues = issues.filter((issue: any) => !issue.pull_request);

      let addedCount = 0;
      let linkedCount = 0;

      // Process Issues
      for (const issue of filteredIssues) {
        const existingTask = tasks.find(t => t.title === issue.title && t.projectId === selectedProjectId);
        
        if (!existingTask) {
          addTask({
            title: issue.title,
            description: issue.body || 'No description provided.',
            status: issue.state === 'open' ? 'backlog' : 'done',
            priority: issue.labels.some((l: any) => l.name.toLowerCase().includes('high') || l.name.toLowerCase().includes('urgent')) ? 'high' : 'medium',
            type: 'GitHub Issue',
            date: new Date(issue.created_at).toLocaleDateString(),
            assignee: issue.assignee?.avatar_url,
            initials: issue.assignee?.login?.substring(0, 2).toUpperCase(),
            reporter: issue.user?.login
          });
          addedCount++;
        }
      }

      // Process Commits and Link to Tasks
      for (const commitData of commitsData) {
        const message = commitData.commit.message;
        const author = commitData.commit.author.name;
        const date = new Date(commitData.commit.author.date).toLocaleDateString();
        const url = commitData.html_url;
        const sha = commitData.sha;

        // Extract Task ID from commit message (e.g., KA-1001)
        const idMatch = message.match(/KA-\d+/);
        if (idMatch) {
          const taskId = idMatch[0];
          const task = tasks.find(t => t.id === taskId);
          
          if (task) {
            const commitObj = {
              id: sha,
              message,
              author,
              date,
              url,
              sha
            };

            // Check if commit already linked
            const alreadyLinked = task.commits?.some(c => c.sha === sha);
            if (!alreadyLinked) {
              const updatedCommits = [...(task.commits || []), commitObj];
              updateTask(task.id, { commits: updatedCommits });
              linkedCount++;
            }
          }
        }
      }

      setStatus({ 
        type: 'success', 
        message: `Sync Protocol Complete. Fetched ${commitsData.length} commits. Linked ${linkedCount} to specific directives. Added ${addedCount} new tasks.` 
      });


    } catch (error: any) {
      setStatus({ type: 'error', message: error.message || 'Failed to sync with GitHub.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-surface-container/50 p-6 rounded-2xl border border-outline-variant shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-on-surface text-surface rounded-xl flex items-center justify-center">
            <Github size={20} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-on-surface tracking-tight">GitHub Directives Sync</h4>
            <p className="text-[10px] font-medium text-on-surface-variant uppercase tracking-wider mt-0.5">Automated Task Ingestion Protocol</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant ml-1 flex items-center gap-2">
              <Link size={10} /> Repository Endpoint
            </label>
            <input 
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder="https://github.com/owner/repository"
              className="w-full bg-surface border border-outline-variant rounded-xl px-4 py-3 text-sm font-medium text-on-surface focus:ring-1 focus:ring-primary shadow-sm transition-all placeholder:opacity-50"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant ml-1 flex items-center gap-2">
              <Key size={10} /> Access Authorization (PAT)
            </label>
            <input 
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="ghp_xxxxxxxxxxxx"
              className="w-full bg-surface border border-outline-variant rounded-xl px-4 py-3 text-sm font-medium text-on-surface focus:ring-1 focus:ring-primary shadow-sm transition-all placeholder:opacity-50"
            />
            <p className="text-[10px] text-on-surface-variant ml-1">Required for private repositories and higher rate limits.</p>
          </div>
        </div>

        <button 
          onClick={handleSync}
          disabled={loading || !repoUrl}
          className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs font-semibold shadow-md transition-all active:scale-[0.98] ${loading ? 'bg-surface-container-highest text-on-surface-variant cursor-not-allowed' : 'bg-primary text-on-primary hover:opacity-90'}`}
        >
          {loading ? <RefreshCw size={14} className="animate-spin" /> : <RefreshCw size={14} />}
          {loading ? 'Initializing Sync...' : 'Authorize & Synchronize'}
        </button>

        {status && (
          <div className={`p-4 rounded-xl border flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300 ${status.type === 'success' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
            {status.type === 'success' ? <CheckCircle2 size={16} className="mt-0.5 shrink-0" /> : <AlertCircle size={16} className="mt-0.5 shrink-0" />}
            <p className="text-xs font-medium leading-relaxed">{status.message}</p>
          </div>
        )}
      </div>

      <div className="p-5 bg-surface-container rounded-2xl border border-outline-variant/60 flex items-center justify-between group shadow-sm">
        <div className="flex items-center gap-3">
          <ExternalLink className="text-on-surface-variant" size={16} />
          <span className="text-xs font-semibold text-on-surface tracking-tight">Open Repository</span>
        </div>
        <a 
          href={repoUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className={`text-[10px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-lg border transition-all ${repoUrl ? 'text-primary border-primary/20 hover:bg-primary/5' : 'text-on-surface-variant border-outline-variant opacity-50 cursor-not-allowed'}`}
        >
          View Source
        </a>
      </div>
    </div>
  );
};
