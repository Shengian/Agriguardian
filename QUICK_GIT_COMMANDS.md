# Quick Git Commands for AgriGuardian

## First Time Setup (Run these commands in order)

```bash
# 1. Initialize git
git init

# 2. Add all files
git add .

# 3. Create first commit
git commit -m "Initial commit: AgriGuardian project"

# 4. Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/agriguardian.git

# 5. Push to GitHub
git push -u origin main
```

## If main branch doesn't exist, use master:

```bash
git branch -M master
git push -u origin master
```

## Daily Use Commands

```bash
# Check what changed
git status

# Add all changes
git add .

# Commit with message
git commit -m "Your commit message here"

# Push to GitHub
git push
```

## Complete Example

```bash
git init
git add .
git commit -m "Initial commit: AgriGuardian - AI Crop Surveillance System"
git remote add origin https://github.com/YOUR_USERNAME/agriguardian.git
git branch -M main
git push -u origin main
```

**Note**: Replace `YOUR_USERNAME` with your actual GitHub username!

