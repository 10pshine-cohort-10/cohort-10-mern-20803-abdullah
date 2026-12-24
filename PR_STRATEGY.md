# 🤔 PR Strategy - Unmerged Previous PR

## Current Situation

You have:
- **Previous PR**: `feature/backend/notes-crud` (not merged yet)
- **Current Branch**: `feature/frontend/notes-ui` (ready for PR)
- **Both have**: Backend and Frontend changes (some overlap)

## 🎯 Recommended Options

### Option 1: Wait for Previous PR to Merge (Best Practice) ⭐

**When to use:**
- If your previous PR will be merged soon (within 1-2 days)
- If there are significant overlapping changes
- If you want clean, sequential PRs

**What to do:**
1. **Keep your current branch as is** (don't create PR yet)
2. **Wait for previous PR** to be reviewed and merged
3. **After merge, update your current branch:**
   ```bash
   git checkout feature/frontend/notes-ui
   git fetch origin
   git rebase origin/develop
   ```
4. **Then create your PR**

**Pros:**
- ✅ Clean git history
- ✅ No merge conflicts
- ✅ Easier for reviewers
- ✅ Follows 10P SHINE best practices

**Cons:**
- ⏳ Have to wait for previous PR

---

### Option 2: Create PR Now (Mark as Draft) 🚧

**When to use:**
- Want reviewers to see your work early
- Need feedback before previous PR merges
- Want to show progress

**What to do:**
1. **Create PR as DRAFT**
2. **Add note in description:**
   ```markdown
   ## ⚠️ Dependencies
   This PR depends on #X (feature/backend/notes-crud).
   Please review #X first, then this PR.
   
   **Do not merge until #X is merged.**
   ```
3. **Mark as "Ready for review" after previous PR merges**

**Pros:**
- ✅ Show work in progress
- ✅ Get early feedback
- ✅ Document your progress

**Cons:**
- ⚠️ May have merge conflicts later
- ⚠️ Reviewers see overlapping code
- ⚠️ More complex to manage

---

### Option 3: Combine Both PRs 🔄

**When to use:**
- Both PRs are closely related
- Want to merge everything at once
- Previous PR hasn't been reviewed yet

**What to do:**
1. **Close previous PR** (or convert to draft)
2. **Merge previous branch into current:**
   ```bash
   git checkout feature/frontend/notes-ui
   git merge feature/backend/notes-crud
   git push origin feature/frontend/notes-ui
   ```
3. **Create one comprehensive PR** with all changes

**Pros:**
- ✅ One PR to review
- ✅ All related changes together
- ✅ Faster merge process

**Cons:**
- ⚠️ Larger PR (harder to review)
- ⚠️ Loses separate history

---

### Option 4: Create Stacked PRs 📚

**When to use:**
- Advanced workflow
- Want both PRs active
- Team uses stacked PR workflow

**What to do:**
1. **Keep previous PR:** `feature/backend/notes-crud` → `develop`
2. **Create new PR:** `feature/frontend/notes-ui` → `feature/backend/notes-crud`
3. **After first merges:** Change second PR base to `develop`

**Pros:**
- ✅ Both PRs visible
- ✅ Clear dependencies
- ✅ Can work independently

**Cons:**
- ⚠️ Complex workflow
- ⚠️ Requires GitHub understanding
- ⚠️ May confuse reviewers

---

## 💡 My Recommendation

Based on your situation, I recommend:

### **Option 1: Wait for Previous PR** ⭐

**Here's why:**
1. Your previous PR likely has backend setup
2. This PR has frontend + more backend
3. Cleaner to merge sequentially
4. Avoids confusion for reviewers
5. Follows best practices

**Timeline:**
- **Now**: Check status of previous PR
- **If being reviewed**: Wait 1-2 days
- **If approved**: Will merge soon
- **After merge**: Update your branch and create PR

---

## 📋 Action Plan

### Step 1: Check Previous PR Status

Go to GitHub:
```
https://github.com/10pshine-cohort-10/cohort-10-mern-20803-abdullah/pulls
```

Check your previous PR:
- Is it being reviewed?
- Are there requested changes?
- Is it approved?
- When will it merge?

### Step 2A: If Previous PR Merging Soon (Within 1-2 Days)

**Wait for it to merge, then:**

```bash
# After previous PR is merged to develop
git checkout develop
git pull origin develop

# Update your feature branch
git checkout feature/frontend/notes-ui
git rebase origin/develop

# If there are conflicts, resolve them
# Then push
git push origin feature/frontend/notes-ui --force-with-lease

# Now create your PR!
```

### Step 2B: If Previous PR Taking Long (3+ Days)

**Create draft PR now:**

1. Go to GitHub
2. Create PR as usual
3. **Check "Create draft pull request"** instead of "Create pull request"
4. Add this note at top of description:

```markdown
## ⚠️ DRAFT - Dependencies

**This PR depends on:** #X (feature/backend/notes-crud)

**Status:** Waiting for #X to be merged first.

**Reviewers:** Please review #X first. This PR will be marked ready after #X merges.

---
```

5. After previous PR merges:
   - Update your branch (rebase)
   - Mark PR as "Ready for review"

### Step 2C: If Previous PR Won't Merge Soon

**Combine both PRs:**

```bash
# Merge previous branch into current
git checkout feature/frontend/notes-ui
git merge feature/backend/notes-crud

# Resolve any conflicts if needed

# Push
git push origin feature/frontend/notes-ui

# Close previous PR (or mark as superseded)
# Create new PR with all changes
```

---

## 🔍 Check What's Different

To see what's different between your branches:

```bash
# See commits unique to current branch
git log feature/backend/notes-crud..feature/frontend/notes-ui --oneline

# See file changes
git diff feature/backend/notes-crud...feature/frontend/notes-ui --name-only
```

---

## 📝 Communication Template

### If Waiting for Previous PR

Comment on previous PR:
```markdown
Hi @reviewer,

I have another PR ready that builds on this one. 
Could you please prioritize reviewing this PR first?

The next PR adds the frontend landing page and enhances the API.

Thanks!
```

### If Creating Draft PR

In draft PR description:
```markdown
## 🚧 Draft PR - Waiting on Dependencies

**This PR depends on:** #X (feature/backend/notes-crud)

**Current Status:** 
- Previous PR under review
- This PR is ready but waiting for #X to merge
- Will mark as ready after #X is merged and conflicts resolved

**What's New in This PR:**
(List only new features not in previous PR)
```

---

## ⚡ Quick Decision Guide

**How soon will previous PR merge?**

- **Today/Tomorrow** → Wait, then create PR ⭐
- **2-3 days** → Create draft PR 🚧
- **1+ week or uncertain** → Combine PRs 🔄
- **Never merging** → Close old, create new 🆕

---

## 🎯 Recommended Action (Right Now)

1. **Check previous PR status:**
   ```bash
   # Open GitHub PRs
   start https://github.com/10pshine-cohort-10/cohort-10-mern-20803-abdullah/pulls
   ```

2. **Ask yourself:**
   - Is it being reviewed actively?
   - Any blockers preventing merge?
   - Expected merge date?

3. **Choose option** based on timeline:
   - **Fast merge (1-2 days)**: Wait ⭐
   - **Medium (3-5 days)**: Draft PR 🚧
   - **Long/uncertain**: Combine 🔄

---

## 📞 Questions to Ask Your Mentor

Before deciding, ask:
1. "What's the status of my previous PR?"
2. "Should I wait for it to merge, or create a new PR?"
3. "Do you prefer stacked PRs or sequential PRs?"
4. "Any guidance on PR workflow for the cohort?"

---

## ✅ Summary

**Best Practice Flow:**
```
PR #1: Backend CRUD → Review → Merge to develop
                                ↓
PR #2: Landing Page + More API → Review → Merge to develop
```

**Current Situation:**
```
PR #1: Backend CRUD → ⏳ Waiting (not merged)
PR #2: Landing Page + More API → ❓ What to do?
```

**Recommendation:**
1. Check PR #1 status
2. If merging soon (1-2 days): **Wait**
3. If taking long: Create **draft PR**
4. If blocked: **Combine PRs**

---

**Need help deciding? Let me know the status of your previous PR!**
