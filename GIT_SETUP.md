# Git Setup Guide for AgriGuardian

## Prerequisites

1. **Install Git** (if not already installed):
   - Download from: https://git-scm.com/download/win
   - Or use: `winget install Git.Git` (Windows Package Manager)

2. **Create a GitHub Account** (if you don't have one):
   - Go to: https://github.com
   - Sign up for a free account

## Step-by-Step Git Setup

### 1. Initialize Git Repository

Open terminal/PowerShell in your project directory and run:

```bash
# Initialize git repository
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "Initial commit: AgriGuardian - AI Crop Surveillance System"
```

### 2. Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `agriguardian` (or any name you prefer)
3. Description: "AI-based crop surveillance and disease detection system"
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**

### 3. Connect Local Repository to GitHub

After creating the repository on GitHub, you'll see instructions. Run these commands:

```bash
# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/agriguardian.git

# Rename default branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

### 4. Alternative: Using SSH (Recommended for frequent pushes)

If you have SSH keys set up:

```bash
git remote add origin git@github.com:YOUR_USERNAME/agriguardian.git
git branch -M main
git push -u origin main
```

## Quick Commands Reference

### Daily Git Workflow

```bash
# Check status
git status

# Add changes
git add .

# Commit changes
git commit -m "Description of changes"

# Push to GitHub
git push

# Pull latest changes
git pull
```

### Useful Commands

```bash
# View commit history
git log

# View remote repositories
git remote -v

# Create a new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Merge branch
git merge feature-name
```

## Important Notes

1. **Logo File**: The `AGRIGUARDIAN.jpg` file should be placed in the `public/` folder. If it's large, consider using Git LFS (Large File Storage).

2. **Environment Variables**: Never commit API keys or sensitive data. Use `.env` files (already in .gitignore).

3. **Node Modules**: The `node_modules/` folder is already ignored - don't commit it.

## Troubleshooting

### If Git is not recognized:
- Install Git from https://git-scm.com/download/win
- Restart your terminal/PowerShell after installation

### If push is rejected:
```bash
# Pull latest changes first
git pull origin main --rebase

# Then push again
git push
```

### If you need to update remote URL:
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/agriguardian.git
```

## Next Steps After Pushing

1. Add a README.md with project description
2. Add license file (MIT, Apache, etc.)
3. Set up GitHub Actions for CI/CD (optional)
4. Add project description and tags on GitHub
5. Enable GitHub Pages if you want to host the site (optional)

## Need Help?

- Git Documentation: https://git-scm.com/doc
- GitHub Guides: https://guides.github.com
- Git Cheat Sheet: https://education.github.com/git-cheat-sheet-education.pdf

