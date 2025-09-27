# GoLive - Decentralized Web Deployment Platform

**ETHGlobal New Delhi Hackathon Project**

GoLive is a revolutionary decentralized platform that transforms GitHub repositories into live, accessible websites using cutting-edge Web3 technologies. Built for developers who want to deploy their projects seamlessly on decentralized infrastructure.

## 🚀 Project Overview

GoLive bridges the gap between traditional development workflows and decentralized web hosting by:

1. **GitHub Integration** - Connect your GitHub repositories with OAuth authentication
2. **Automated Building** - Download repository as ZIP and build using Fluence network
3. **Decentralized Storage** - Store build/dist files on Walrus (Sui's decentralized storage)
4. **ENS Integration** - Use Ethereum Name Service for human-readable domain mapping
5. **Live Deployment** - Deploy and showcase websites in embedded iframes

## 🏗️ Architecture

```
GitHub Repo → Download ZIP → Fluence Build → Walrus Storage → ENS Mapping → Live Website
```

### Technology Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Authentication**: NextAuth.js with GitHub OAuth
- **Build System**: Fluence Network (Decentralized Computing)
- **Storage**: Walrus (Sui's Decentralized Storage Network)
- **Domain**: ENS (Ethereum Name Service)
- **Deployment**: Decentralized hosting with iframe embedding

## 🌟 Key Features

### For Developers
- **One-Click Deployment** - Deploy GitHub repos to decentralized web in seconds
- **Automatic Building** - Fluence network handles build processes automatically
- **Decentralized Hosting** - No single point of failure with Walrus storage
- **Custom Domains** - Use ENS for memorable, decentralized domain names
- **Live Preview** - Instant preview of deployed websites

### For the Ecosystem
- **Web3 Native** - Built entirely on decentralized infrastructure
- **Censorship Resistant** - Deployed sites can't be taken down by centralized authorities
- **Cost Effective** - Leverage decentralized networks for affordable hosting
- **Developer Friendly** - Familiar GitHub workflow with Web3 benefits

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+
- GitHub account
- Ethereum wallet (for ENS)
- Sui wallet (for Walrus)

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
NEXTAUTH_URL=http://localhost:5173
NEXTAUTH_SECRET=your-secret-key
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
FLUENCE_API_KEY=your-fluence-api-key
WALRUS_ENDPOINT=your-walrus-endpoint
ENS_PROVIDER_URL=your-ethereum-provider-url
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

### Step 2: Automated Building
- Repository is downloaded as ZIP file
- Fluence network processes and builds the project
- Build artifacts (dist/build files) are generated

### Step 3: Decentralized Storage
- Build files are uploaded to Walrus storage network
- Receive unique content identifiers (CIDs)
- Files are distributed across decentralized nodes

### Step 4: ENS Integration
- Map your project to a human-readable ENS domain
- Configure DNS records to point to Walrus storage
- Enable decentralized domain resolution

### Step 5: Live Deployment
- Website becomes accessible via ENS domain
- Embedded iframe shows live preview
- Share your decentralized website with the world

## 🏆 ETHGlobal New Delhi Hackathon

This project is built for ETHGlobal New Delhi, showcasing:

- **Innovation in Web3 Infrastructure** - Combining multiple decentralized technologies
- **Developer Experience** - Maintaining familiar workflows while leveraging Web3
- **Practical Utility** - Solving real problems in decentralized web hosting
- **Technical Excellence** - Integration of Fluence, Walrus, and ENS technologies

### Hackathon Categories
- **Best Use of Fluence** - Decentralized computing for build processes
- **Best Use of Walrus** - Decentralized storage for website files
- **Best Use of ENS** - Human-readable domains for Web3 websites
- **Best Overall Project** - Complete decentralized deployment solution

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
- **Landing Page** - Project introduction and features
- **GitHub Integration** - Repository browsing and selection
- **Build Pipeline** - Fluence integration for automated building
- **Storage Manager** - Walrus integration for file storage
- **ENS Manager** - Domain mapping and resolution
- **Preview Frame** - Live website embedding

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
- **Fluence Network** - For decentralized computing infrastructure
- **Walrus/Sui** - For decentralized storage solutions
- **ENS** - For decentralized domain name services
- **GitHub** - For repository hosting and API access

## 📞 Contact

- **Team**: GoLive Developers
- **Event**: ETHGlobal New Delhi 2024
- **GitHub**: [github.com/your-username/golive](https://github.com/your-username/golive)

---

**Built with ❤️ for ETHGlobal New Delhi Hackathon**