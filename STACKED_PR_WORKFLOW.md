# 🔄 Stacked PR Workflow - Queue Multiple PRs

## ✅ Your Strategy: Create PR Now, Continue Working

**What you want:**
- Create PR for current work (don't wait)
- Continue building new features
- Mentor reviews and merges PRs in order: PR1 → PR2 → PR3...

**This is valid!** Here's how to do it properly:

---

## 🎯 Workflow Overview

```
PR #1: Backend CRUD          [Under Review] → Merge first
         ↓
PR #2: Landing Page + API    [Create NOW] → Merge second  
         ↓
PR #3: New features          [Work on next] → Merge third
         ↓
...and so on
```

**Benefits:**
- ✅ Show all your work
- ✅ Keep working without blocking
- ✅ Mentor sees progress
- ✅ Faster development pace

---

## 🚀 Step-by-Step: Create This PR Now

### Step 1: Create PR on GitHub

Go to your repository:
```
https://github.com/10pshine-cohort-10/cohort-10-mern-20803-abdullah
```

Click **"Compare & pull request"** or create new PR:
- **Base**: `develop`
- **Compare**: `feature/frontend/notes-ui`

### Step 2: Use This PR Description

**Title:**
```
feat: implement ScribeFlow landing page and notes CRUD API
```

**Description:** (Copy from `PULL_REQUEST_TEMPLATE.md` and ADD this at the top:)

```markdown
## ⚠️ PR Dependencies

**This PR depends on:** #X (feature/backend/notes-crud)

**Merge Order:**
1. ✅ PR #X (backend) must merge first
2. ⏳ Then this PR can be merged

**Note to Reviewer:**
This PR builds on the previous backend PR. Please review and merge in order.
If previous PR is not merged yet, this PR may show some overlapping changes.

---

[Rest of your PR description from PULL_REQUEST_TEMPLATE.md]
```

### Step 3: Add Labels

- `feature`
- `frontend`
- `backend`
- `depends-on-other-pr` (if available)
- `ready-for-review` OR `draft` (your choice)

### Step 4: Comment on PR

After creating, add a comment:

```markdown
## 📝 Review Notes

**Dependencies:** This PR depends on #X being merged first.

**Suggested Review Order:**
1. Review PR #X (backend setup)
2. After #X is merged, review this PR
3. This will ensure clean review without duplicate code

**If reviewing now:** You may see some backend code that's also in PR #X. 
That's expected and will be resolved when PRs are merged in order.

Ready for feedback! 🚀
```

---

## 🆕 Continue Working on New Features

After creating this PR, start new work:

### Create New Feature Branch

```bash
# Make sure you're starting from latest develop
git checkout develop
git pull origin develop

# Create new feature branch
git checkout -b feature/frontend/search-functionality

# Start working on new feature!
```

**OR** if you want to build on current work:

```bash
# Branch from your current feature
git checkout feature/frontend/notes-ui
git checkout -b feature/frontend/search-functionality

# Start working!
```

### Work Flow

```bash
# Make changes
# Edit files

# Commit
git add .
git commit -m "feat: add search functionality"

# Push
git push origin feature/frontend/search-functionality

# Create PR when ready
# This will be PR #3!
```

---

## 📋 Managing Multiple PRs

### PR #1 (Previous - Backend)
- **Status**: Under review
- **Action**: Wait for mentor review
- **Your task**: Address feedback if any

### PR #2 (Current - Landing Page)
- **Status**: Create now!
- **Action**: Create PR, mark dependencies
- **Your task**: Ready for review after PR #1 merges

### PR #3 (Next - New Features)
- **Status**: Start working
- **Action**: Create branch, build features
- **Your task**: Create PR when ready

---

## 🎯 Important Notes for Stacked PRs

### 1. Clear Dependencies

Always note which PR depends on which:

```markdown
## Dependencies
- Depends on: #1 (backend setup)
- Must merge after: #1
```

### 2. Expected Conflicts

Your mentor will see:
- Some code appears in multiple PRs (expected!)
- Will resolve as PRs merge in order
- Not a problem, just needs awareness

### 3. Update PRs After Merges

When PR #1 merges:

```bash
# Update your PR #2 branch
git checkout feature/frontend/notes-ui
git fetch origin
git rebase origin/develop
git push origin feature/frontend/notes-ui --force-with-lease
```

This removes duplicate code and shows only new changes!

### 4. Communication

Comment on PRs with updates:

```markdown
## Update: PR #1 Merged ✅

Previous PR has been merged. This PR has been rebased on latest develop.

Ready for review - now shows only new changes!
```

---

## 📝 PR Description Template with Dependencies

Use this format for stacked PRs:

```markdown
# 🚀 [Feature Name]

## ⚠️ Dependencies
**Depends on:** #X (feature/backend/notes-crud)
**Merge order:** This PR should merge after #X

**Status:** 
- [ ] Previous PR merged
- [ ] This PR rebased on latest develop
- [ ] Ready for final review

---

## 📋 Summary
[Your summary here]

## 🎯 What's Changed
[Your changes - only NEW stuff, not from previous PR]

## 🧪 Testing
[How to test THIS PR specifically]

---

**Note:** Some code may overlap with #X until it merges. This is expected.
```

---

## 🔄 Workflow Diagram

```
You:                    Mentor:
│                       │
├─ Create PR #1         │
│  (backend)            ├─ Review PR #1
│                       │  
├─ Create PR #2 ───────→├─ See PR #2
│  (landing page)       │  (notes dependency)
│                       │
├─ Start PR #3          ├─ Merge PR #1 ✅
│  (new feature)        │
│                       ├─ Review PR #2
├─ Update PR #2         │
│  (rebase)             │
│                       ├─ Merge PR #2 ✅
├─ Create PR #3 ───────→│
│                       ├─ Review PR #3
│                       │
│                       ├─ Merge PR #3 ✅
```

---

## ✅ Benefits of This Approach

**For You:**
- ✅ Keep working without blocking
- ✅ Show continuous progress
- ✅ Learn faster with more PRs
- ✅ Build portfolio of work

**For Mentor:**
- ✅ See all your work
- ✅ Review at their pace
- ✅ Track your progress
- ✅ Provide feedback on multiple fronts

**For Project:**
- ✅ Faster development
- ✅ More features delivered
- ✅ Clear work separation
- ✅ Good git history (after rebases)

---

## ⚠️ Potential Challenges

### Challenge 1: Overlapping Code
**Issue:** Same code in multiple PRs
**Solution:** Note in description, will resolve after merge

### Challenge 2: Merge Conflicts
**Issue:** PRs conflict with each other
**Solution:** Rebase after each merge

### Challenge 3: Review Confusion
**Issue:** Reviewer sees duplicate code
**Solution:** Clear dependency notes

### Challenge 4: Breaking Changes
**Issue:** PR #1 changes break PR #2
**Solution:** Update PR #2 after PR #1 merges

---

## 🎓 Best Practices

### 1. Clear Naming
```bash
feature/backend/notes-crud
feature/frontend/landing-page
feature/frontend/search
feature/api/pagination
```

### 2. Small, Focused PRs
- Each PR = One feature
- Easier to review
- Faster to merge

### 3. Good Documentation
- Clear descriptions
- Note dependencies
- Update after merges

### 4. Regular Communication
- Comment on PRs
- Update status
- Ask for reviews

---

## 🚀 Your Action Plan RIGHT NOW

### Step 1: Create PR for Current Work (5 minutes)

```bash
# Your branch is already pushed, so just:
# Go to GitHub and create PR
```

1. Go to: https://github.com/10pshine-cohort-10/cohort-10-mern-20803-abdullah
2. Click "Compare & pull request"
3. Add dependency note at top
4. Use `PULL_REQUEST_TEMPLATE.md` for description
5. Create PR!

### Step 2: Start New Feature (Now)

```bash
# Option A: Branch from develop (clean start)
git checkout develop
git pull origin develop
git checkout -b feature/frontend/search

# Option B: Branch from current (build on top)
git checkout feature/frontend/notes-ui
git checkout -b feature/frontend/search

# Start coding!
```

### Step 3: Keep Working

- Build new features
- Create PRs when ready
- Let mentor review in order

---

## 📞 Communication Template

### In PR Description

```markdown
## ⚠️ Dependencies

**Depends on:** #X (feature/backend/notes-crud)

**Merge Strategy:**
1. PR #X merges first ← Previous backend work
2. This PR merges second ← Landing page + API
3. Future PRs merge after ← New features

**For Reviewers:**
This is part of a series of PRs. Please review in order:
- PR #X (backend) - highest priority
- This PR - review after #X
- Future PRs - will come next

Happy to address feedback on any PR anytime!
```

### Message to Mentor

```markdown
Hi @mentor,

I have multiple PRs ready for review:
1. PR #X - Backend CRUD (review first priority)
2. PR #Y - Landing Page (review after #X)

I'm continuing to work on additional features while these are under review.
Happy to address feedback on any of them!

Let me know if you'd prefer I wait between PRs or if this workflow works!

Thanks! 🙏
```

---

## ✅ Summary

**Your Plan:**
1. ✅ Create PR for current work NOW
2. ✅ Continue working on new features
3. ✅ Mentor reviews and merges in order
4. ✅ Update PRs after each merge

**This works!** Just make sure to:
- ✅ Note dependencies clearly
- ✅ Rebase after merges
- ✅ Communicate with mentor
- ✅ Keep PRs focused and small

---

## 🎉 Go For It!

**Create your PR now:**
```
https://github.com/10pshine-cohort-10/cohort-10-mern-20803-abdullah/compare/develop...feature/frontend/notes-ui?expand=1
```

**Then keep building!**

This is a productive workflow that works well for active developers! 🚀✨

---

**You have the right mindset - keep shipping code!** 💪
