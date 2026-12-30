# 🔄 How to Change PR Base Branch from Develop to Main

## 📋 Situation

- Mentor commented on PR #3 (backend API): **"create PR for main branch"**
- Your PR #3 currently targets `develop`
- Need to change it to target `main`

---

## ✅ Solution: Change Base Branch on GitHub

### Step 1: Go to Your PR #3

Go to your backend API PR:
```
https://github.com/10pshine-cohort-10/cohort-10-mern-20803-abdullah/pulls
```

Click on PR #3 (backend CRUD API)

### Step 2: Change Base Branch

**On the PR page:**

1. **Look for the branch names** at the top (shows: `base:develop ← compare:your-branch`)

2. **Click "Edit"** button next to the branch names
   - It's a small button near the base/compare branches

3. **Change base branch:**
   - Click on "develop" dropdown
   - Select **"main"** from the list

4. **Confirm change:**
   - GitHub will ask: "Are you sure you want to change the base?"
   - Click **"Change base"**

5. **Done!** ✅
   - PR now targets `main` instead of `develop`
   - GitHub will recalculate the diff

---

## 🖼️ Visual Guide

**What to look for:**

```
┌─────────────────────────────────────────────┐
│ Open  feature/backend/notes-crud            │
│                                             │
│ wants to merge X commits into               │
│ [develop ▼] from [feature/backend/... ▼]   │
│         ↑                                   │
│      Click "Edit" here                      │
└─────────────────────────────────────────────┘
```

**After clicking Edit:**

```
┌─────────────────────────────────────────────┐
│ Change base branch                          │
│                                             │
│ Select new base branch:                     │
│ ○ develop                                   │
│ ● main          ← Select this               │
│ ○ other-branch                              │
│                                             │
│ [Change base]  [Cancel]                     │
└─────────────────────────────────────────────┘
```

---

## 📝 After Changing Base

### What Happens:

1. **GitHub recalculates diff**
   - Shows changes compared to `main` (not `develop`)
   - May show more or fewer files depending on differences

2. **PR updates automatically**
   - All comments preserved
   - Commits remain same
   - Just base branch changed

3. **Notifications sent**
   - Reviewers get notified of the change

### Add a Comment:

After changing, add this comment to the PR:

```markdown
## ✅ Base Branch Updated

Changed base branch from `develop` to `main` as requested by @tahirakhter-10p.

PR now targets `main` branch for merge.

Ready for review! 🚀
```

---

## 🎯 For Current PR (Notes UI - PR #4)

Since this is a NEW PR you haven't created yet:

**When creating PR #4, make sure to:**
1. Select `main` as base branch from the start
2. Don't need to change later

**Use this link:**
```
https://github.com/10pshine-cohort-10/cohort-10-mern-20803-abdullah/compare/main...abdullahrajpot:cohort-10-mern-20803-abdullah:feature/frontend/notes-ui
```

This link already has `main` selected! ✅

---

## 🔄 Summary of Actions

### For PR #3 (Backend API - Already Created):
1. ✅ Go to PR page on GitHub
2. ✅ Click "Edit" next to branch names
3. ✅ Change base from `develop` to `main`
4. ✅ Click "Change base"
5. ✅ Add comment confirming change

### For PR #4 (Notes UI - Creating Now):
1. ✅ Use link with `main` as base
2. ✅ Create PR directly to `main`
3. ✅ No need to change later

---

## ⚠️ Important Notes

### Can't Find "Edit" Button?

**Make sure:**
- You're on the PR page (not the compare page)
- You're logged in as the PR author
- PR is open (not closed/merged)

**Where to look:**
- Near the top of the PR
- Next to: `base:develop ← compare:your-branch`
- Small "Edit" link/button

### If You Can't Change It:

**Alternative: Close and Recreate**

If you can't change base branch:

1. **Close the old PR:**
   - Add comment: "Closing to recreate with correct base branch"
   - Click "Close pull request"

2. **Create new PR to main:**
   - Use the compare link with `main`
   - Reference old PR number in description
   - Add: "Supersedes #X (closed to change base branch)"

---

## 🎓 Why This Matters

**Your mentor wants:**
- All PRs → `main` branch
- Simpler workflow
- Direct merges to main
- No develop branch workflow for this project

**Going forward:**
- Always create PRs to `main`
- Check base branch before creating
- Use the direct links I provide (they have `main` pre-selected)

---

## ✅ Quick Action Steps

### Right Now - For PR #3:

1. Go to: https://github.com/10pshine-cohort-10/cohort-10-mern-20803-abdullah/pulls
2. Click on your backend API PR (PR #3)
3. Find "Edit" next to branch names
4. Change `develop` → `main`
5. Click "Change base"
6. Add comment confirming change

### Next - For PR #4:

1. Click: https://github.com/10pshine-cohort-10/cohort-10-mern-20803-abdullah/compare/main...abdullahrajpot:cohort-10-mern-20803-abdullah:feature/frontend/notes-ui
2. Verify base is `main` ✅
3. Create PR
4. Done!

---

## 📞 If You Need Help

If you can't find the Edit button or have issues:

**Comment on PR #3:**
```markdown
@tahirakhter-10p I'd like to change this PR to target main branch as requested, 
but I'm having trouble finding the edit option. Could you help change the base 
branch, or should I close this and create a new PR targeting main?
```

**Or close and recreate:**
- Less ideal but works
- Close old PR with explanation
- Create new PR to main
- Reference old PR number

---

**Go change PR #3's base branch to main now!** 🔄

Then create PR #4 using the link with main pre-selected! 🚀
