#!/bin/bash

# Furniture Gallery - Git + Vercel Deploy Script
# Pushes changes to GitHub which triggers Vercel auto-deployment

set -e  # Exit on any error

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   Furniture Gallery - Deploy to Vercel    ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════╝${NC}"
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo -e "${YELLOW}Git repository not initialized. Initializing now...${NC}"
    git init
    echo -e "${GREEN}✓ Git initialized${NC}"
    echo ""
fi

# Check if remote is set
if ! git remote | grep -q "origin"; then
    echo -e "${YELLOW}No remote repository configured.${NC}"
    echo -e "${BLUE}Please set up GitHub repository and run:${NC}"
    echo -e "${BLUE}  git remote add origin <your-repo-url>${NC}"
    echo ""
    read -p "$(echo -e ${BLUE}Do you want to continue without pushing to remote? [y/N]: ${NC})" continue_local
    if [[ ! $continue_local =~ ^[Yy]$ ]]; then
        exit 0
    fi
    SKIP_PUSH=true
else
    SKIP_PUSH=false
fi

# Check if there are changes to commit
if git diff-index --quiet HEAD -- 2>/dev/null || [ ! -f ".git/HEAD" ]; then
    if [ ! -f ".git/HEAD" ]; then
        echo -e "${YELLOW}First commit - adding all files${NC}"
    else
        echo -e "${YELLOW}No changes to commit${NC}"
    fi
    
    # Show what will be added
    echo ""
    git status --short 2>/dev/null || git add -n .
    echo ""
    
    # Prompt for commit message
    read -p "$(echo -e ${BLUE}Enter commit message [Initial commit]: ${NC})" commit_message
    
    if [ -z "$commit_message" ]; then
        if [ ! -f ".git/HEAD" ]; then
            commit_message="Initial commit - Furniture Gallery"
        else
            commit_message="Update: $(date '+%Y-%m-%d %H:%M:%S')"
        fi
    fi
    
    # Add all changes
    echo -e "${GREEN}Adding changes...${NC}"
    git add .
    
    # Commit
    echo -e "${GREEN}Committing: $commit_message${NC}"
    git commit -m "$commit_message" || echo -e "${YELLOW}Nothing to commit${NC}"
else
    echo -e "${GREEN}Changes detected${NC}"
    
    # Show status
    echo ""
    git status --short
    echo ""
    
    # Prompt for commit message
    read -p "$(echo -e ${BLUE}Enter commit message: ${NC})" commit_message
    
    if [ -z "$commit_message" ]; then
        commit_message="Update: $(date '+%Y-%m-%d %H:%M:%S')"
    fi
    
    # Add all changes
    echo -e "${GREEN}Adding changes...${NC}"
    git add .
    
    # Commit
    echo -e "${GREEN}Committing: $commit_message${NC}"
    git commit -m "$commit_message"
fi

# Push to GitHub
if [ "$SKIP_PUSH" = false ]; then
    echo -e "${GREEN}Pushing to GitHub...${NC}"
    
    # Check if we need to set upstream
    current_branch=$(git branch --show-current)
    if ! git rev-parse --abbrev-ref --symbolic-full-name @{u} &>/dev/null; then
        echo -e "${YELLOW}Setting upstream branch...${NC}"
        git push -u origin "$current_branch"
    else
        git push
    fi
    
    echo ""
    echo -e "${GREEN}✓ Successfully pushed to GitHub!${NC}"
    echo ""
    echo -e "${BLUE}Vercel will automatically rebuild and deploy.${NC}"
    echo -e "${BLUE}Monitor deployment at: https://vercel.com/dashboard${NC}"
else
    echo ""
    echo -e "${GREEN}✓ Changes committed locally${NC}"
    echo -e "${YELLOW}⚠ Skipped push to remote repository${NC}"
    echo ""
    echo -e "${BLUE}To deploy to Vercel:${NC}"
    echo -e "${BLUE}1. Create a GitHub repository${NC}"
    echo -e "${BLUE}2. Run: git remote add origin <your-repo-url>${NC}"
    echo -e "${BLUE}3. Run this script again${NC}"
    echo -e "${BLUE}4. Import the repository in Vercel dashboard${NC}"
fi
echo ""
