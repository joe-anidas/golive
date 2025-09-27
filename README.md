# GitHub Repo Browser

A simple Next.js application that allows users to authenticate with GitHub and browse/download their repositories.

## Features

- GitHub OAuth authentication
- Browse all user repositories
- Download repositories as ZIP files
- Clean, responsive UI

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up GitHub OAuth App:
   - Go to GitHub Settings > Developer settings > OAuth Apps
   - Create a new OAuth App
   - Set Authorization callback URL to: `http://localhost:3000/api/auth/callback/github`
   - Copy the Client ID and Client Secret

3. Create environment file:
```bash
cp .env.example .env.local
```
   - Update `.env.local` with your GitHub OAuth credentials

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. Click "Sign in with GitHub" to authenticate
2. Browse your repositories in the main dashboard (including private repos)
3. Click "View" to open a repository on GitHub
4. Click "Download" to download the repository as a ZIP file

## Troubleshooting

### Private repositories not showing
- Make sure your GitHub OAuth app has the correct scopes: `repo read:user user:email`
- Re-authenticate by signing out and signing back in

### Download not working
- Check browser console for error messages
- Ensure you have access to the repository
- Try refreshing the page and re-authenticating

### No repositories showing
- Check that you have repositories in your GitHub account
- Verify the GitHub OAuth credentials in `.env.local`
- Check browser console for API errors

## Tech Stack

- Next.js 15
- NextAuth.js for GitHub authentication
- Tailwind CSS for styling
- TypeScript
- Octokit for GitHub API integration