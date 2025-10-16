# GoLive - GitHub Repository Deployment Platform

**ETHGlobal New Delhi Hackathon Project**

GoLive is a modern platform that transforms GitHub repositories into live, accessible websites with an intuitive deployment pipeline. Built for developers who want to deploy their projects seamlessly with a beautiful, user-friendly interface.

## 🚀 Project Overview

GoLive simplifies the deployment process by:

1. **GitHub Integration** - Connect your GitHub repositories with OAuth authentication
2. **Repository Selection** - Browse and select from your GitHub repositories
3. **Automated Building** - Simulate automated build processes
4. **Live Preview** - Preview deployed websites in embedded iframes
5. **Easy Management** - Manage multiple deployed sites from one dashboard

## 🏗️ Architecture

```
GitHub Repo → Repository Selection → Build Process → Live Website → Preview Dashboard
```

### Technology Stack

- **Frontend**: Next.js + React + Tailwind CSS
- **Authentication**: NextAuth.js with GitHub OAuth
- **UI Framework**: Radix UI + Lucide Icons
- **Styling**: Tailwind CSS with custom brutalist design
- **Deployment**: Modern web hosting with iframe embedding

## 🌟 Key Features

### For Developers
- **GitHub OAuth Integration** - Seamlessly connect with your GitHub account
- **Repository Browser** - Browse and select from all your repositories
- **Beautiful UI** - Modern brutalist design with smooth animations
- **Live Preview** - Instant preview of deployed websites in iframes
- **Multi-Site Management** - Manage multiple deployed sites from one dashboard

### For the User Experience
- **Intuitive Interface** - Clean, modern design that's easy to navigate
- **Responsive Design** - Works perfectly on desktop and mobile devices
- **Fast Performance** - Optimized for speed and smooth interactions
- **Developer Friendly** - Familiar GitHub workflow with enhanced UI

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+
- GitHub account

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/golive
cd golive
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

Add your configuration:
```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to `http://localhost:5173`

## 🎯 How It Works

### Step 1: Connect GitHub
- Authenticate with GitHub OAuth
- Browse and select your repositories
- Choose the repository you want to deploy

### Step 2: Repository Selection
- Browse through your GitHub repositories
- View repository details, languages, and descriptions
- Select the repository you want to deploy

### Step 3: Deployment Process
- Simulated build process with visual progress
- Step-by-step deployment pipeline visualization
- Real-time status updates during deployment

### Step 4: Live Preview
- Website becomes accessible via generated URL
- Embedded iframe shows live preview
- Share your deployed website with others

## 🏆 ETHGlobal New Delhi Hackathon

This project is built for ETHGlobal New Delhi, showcasing:

- **Modern UI/UX Design** - Beautiful brutalist design with smooth animations
- **Developer Experience** - Intuitive GitHub integration and repository management
- **Technical Excellence** - Clean code architecture and responsive design
- **User-Friendly Interface** - Easy-to-use deployment pipeline visualization

### Hackathon Categories
- **Best UI/UX Design** - Modern brutalist design with excellent user experience
- **Best Developer Tools** - Streamlined GitHub integration and deployment workflow
- **Best Overall Project** - Complete deployment platform with beautiful interface

## 🔧 Development

### Project Structure
```
src/
├── components/          # React components
│   ├── LandingPage.jsx # Main landing page
│   ├── GitHubInput.jsx # Repository selection
│   └── DeployPreview.jsx # Deployment preview
├── pages/api/          # API routes
├── lib/                # Utility functions
└── styles/             # CSS and styling
```

### Key Components
- **Landing Page** - Project introduction and features with beautiful design
- **GitHub Integration** - OAuth authentication and repository browsing
- **Deployment Pipeline** - Visual step-by-step deployment process
- **Repository Manager** - Browse, select, and manage GitHub repositories
- **Preview System** - Live website preview with iframe embedding
- **Dashboard** - Manage multiple deployed sites from one interface

## 🚀 Deployment

### Production Deployment
```bash
npm run build
npm run preview
```

### Environment Setup
Ensure all environment variables are configured for production:
- GitHub OAuth app with production callback URLs
- Fluence network access credentials
- Walrus storage endpoint configuration
- ENS provider setup

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **ETHGlobal** - For organizing the New Delhi hackathon
- **Next.js Team** - For the amazing React framework
- **Tailwind CSS** - For the utility-first CSS framework
- **Radix UI** - For accessible UI components
- **GitHub** - For repository hosting and API access

## 📞 Contact

- **Team**: GoLive Developers
- **Event**: ETHGlobal New Delhi 2024
- **GitHub**: [github.com/your-username/golive](https://github.com/your-username/golive)

---

**Built with ❤️ for ETHGlobal New Delhi Hackathon**