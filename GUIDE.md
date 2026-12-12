# Manual guide: Git, GitHub, Vercel and AWS

You do every step yourself. Go in order, because each part builds on the one before.

Already done for you:
- the website files in `~/Downloads/dummy-site`
- `git init` (the folder is already a git repository)
- an SSH key on your Mac (`~/.ssh/id_ed25519`)

---

## Part 0 – Words you'll see

| Word | Meaning |
|---|---|
| **Repository (repo)** | A project folder plus its whole history of changes |
| **Commit** | A save point: a snapshot of your files with a short note |
| **Local** | The copy on your Mac |
| **Remote / origin** | The copy on GitHub |
| **Push** | Send your new commits from your Mac to GitHub |
| **Pull** | Bring new commits from GitHub down to your Mac |
| **Branch** | A separate line of work, so you can try things without touching `main` |
| **Pull request (PR)** | A request on GitHub to merge one branch into another |
| **Deploy** | Put the website online |

---

## Part 1 – Open Terminal in your project

1. Press **Cmd + Space**, type **Terminal** and press Enter.
2. Go into the project folder:

```bash
cd ~/Downloads/dummy-site
```

3. See what git thinks of the folder:

```bash
git status
```

You'll see three files listed in red as "Untracked". That means git can see them but isn't saving them yet.

---

## Part 2 – Tell git who you are (one time only)

Every commit is stamped with your name and email. Put your own in place of the examples:

```bash
git config --global user.name "Your Name"
```

```bash
git config --global user.email "you@example.com"
```

The email shows publicly on GitHub. To keep yours private, use GitHub's noreply address instead: GitHub → **Settings** → **Emails** shows one that looks like `12345+username@users.noreply.github.com`.

---

## Part 3 – Connect your Mac to GitHub with the SSH key (one time only)

1. Copy your public key to the clipboard:

```bash
pbcopy < ~/.ssh/id_ed25519.pub
```

2. In your browser go to **github.com** → your photo (top right) → **Settings** → **SSH and GPG keys** → **New SSH key**.
3. Title: `My Mac`. Key type: **Authentication Key**. Paste into **Key** (Cmd + V). Click **Add SSH key**.
4. Test the connection:

```bash
ssh -T git@github.com
```

The first time, it asks "Are you sure you want to continue connecting?" Type `yes` and press Enter.
It worked if you see: **"Hi your-username! You've successfully authenticated…"**

> Only ever share the `.pub` file. The other file, `id_ed25519` with no `.pub`, is private: never paste it anywhere.

---

## Part 4 – Create an empty repository on GitHub

1. On github.com click **+** (top right) → **New repository**.
2. Repository name: `dummy-site`.
3. Choose **Public**.
4. **Do not** tick "Add a README", ".gitignore" or "license", because your files already exist on your Mac.
5. Click **Create repository**.
6. On the next page click the **SSH** button and copy the address. It looks like `git@github.com:YOUR-USERNAME/dummy-site.git`.

---

## Part 5 – Your first commit and push

Back in Terminal:

1. **Stage** every file (pick what goes into the next save point):

```bash
git add .
```

2. **Commit** (make the save point):

```bash
git commit -m "First commit: dummy site"
```

3. Tell git where GitHub is (use **your** address from Part 4):

```bash
git remote add origin git@github.com:YOUR-USERNAME/dummy-site.git
```

4. **Push** to GitHub:

```bash
git push -u origin main
```

`-u` links your local `main` to GitHub's `main`, so from now on a plain `git push` is enough.

Refresh the repo page on GitHub: your files are there. 🎉

---

## Part 6 – The everyday loop: change → commit → push

1. Open `index.html` in any text editor (TextEdit works too: right-click → Open With).
2. Change `v1 – first commit` to `v2 – my first change` and save.
3. See what changed:

```bash
git status
```

```bash
git diff
```

The old line is in red, the new one in green. Press `q` to leave the diff.

4. Save and upload it:

```bash
git add .
```

```bash
git commit -m "Change version to v2"
```

```bash
git push
```

5. Look at your history:

```bash
git log --oneline
```

---

## Part 7 – Pull: getting changes made somewhere else

This is what happens when a teammate, or you on another computer, changes the code.

1. On GitHub open your repo → click `README.md` → click the **pencil** icon (Edit).
2. Add a line at the bottom, for example `Edited on GitHub.`
3. Click **Commit changes…** → **Commit changes**.
4. Your Mac doesn't have that change yet. Bring it down:

```bash
git pull
```

5. Open `README.md` on your Mac: the new line is there.

> **Golden rule:** run `git pull` before you start working, and `git push` when you finish.

---

## Part 8 – Branches and pull requests

1. Make a new branch and move onto it:

```bash
git switch -c new-heading
```

2. In `index.html`, change the `<h1>` text to anything you like and save.
3. Commit and push the branch:

```bash
git add .
```

```bash
git commit -m "Try a new heading"
```

```bash
git push -u origin new-heading
```

4. On GitHub a yellow bar appears: **"new-heading had recent pushes"** → click **Compare & pull request** → **Create pull request**.
5. Check the **Files changed** tab, then click **Merge pull request** → **Confirm merge**.
6. Back on your Mac, return to `main` and pull the merged work:

```bash
git switch main
```

```bash
git pull
```

7. Delete the finished branch on your Mac:

```bash
git branch -d new-heading
```

---

## Part 9 – Host it on Vercel (free `.vercel.app` address)

Vercel doesn't give free custom domains, but every project gets a free address like `dummy-site-abc.vercel.app`.

1. Go to **vercel.com/signup**.
2. Pick the **Hobby** plan (free, for personal projects) and type your name.
3. Click **Continue with GitHub** and approve the access request.
4. On the dashboard: **Add New…** → **Project**.
5. Find `dummy-site` → **Import**. If it isn't listed, click **Adjust GitHub App Permissions** and give Vercel access to that repo.
6. Framework Preset: **Other**. Leave everything else as it is → **Deploy**.
7. After about 20 seconds you get a live link. Open it: that's your site on the internet.
8. Optional, a nicer address: Project → **Settings** → **Domains** → edit the `.vercel.app` name, e.g. `yourname-dummy.vercel.app`.

**Test auto-deploy:** change the version line to `v3`, then `git add .`, `git commit -m "v3"`, `git push`. Within a minute the Vercel site shows v3 without you doing anything else. That's how a real site gets updated.

---

## Part 10 – Host it on AWS Amplify (free tier)

### 10a. Create the AWS account

1. Go to **aws.amazon.com/free** → **Create a free account**.
2. Enter your email and an account name (e.g. `dummy-site-learning`), then verify the email code.
3. Create a strong **root password**, and save it in your password manager.
4. If AWS offers a choice, pick the **Free plan**. It won't charge you unless you choose to upgrade later.
5. Contact info: choose **Personal**.
6. Card details: AWS requires a card even for free use. It may place a small temporary hold (around US $1) to check the card.
7. Phone verification: enter the SMS or voice code.
8. Support plan: **Basic support – Free**.

### 10b. Safety first: a budget alert

1. Sign in to the AWS Console → search **Budgets** → **Create budget**.
2. Choose **Use a template** → **Zero spend budget** → enter your email → **Create budget**.

You'll now get an email if anything ever starts to cost money.

### 10c. Deploy with Amplify

1. In the Console search bar type **Amplify** → open **AWS Amplify**.
2. Top right, pick a region close to you (e.g. **US East (N. Virginia)**).
3. **Create new app** (or **Deploy an app**) → choose **GitHub** → **Next** → approve the GitHub access request.
4. Pick the `dummy-site` repository and the `main` branch → **Next**.
5. Build settings: leave them as they are. It's a plain HTML site, so there's nothing to build → **Next**.
6. **Save and deploy**. When it finishes, you get an address like `https://main.d1abc23xyz.amplifyapp.com`.
7. Push a change (e.g. `v4`) and watch Amplify redeploy on its own, just like Vercel.

### 10d. Cleaning up when you're done

Amplify → your app → **App settings** → **General settings** → **Delete app**. That way it can never run up a bill.

---

## Part 11 – Daily cheat sheet

```bash
git pull
```

…edit files…

```bash
git status
```

```bash
git add .
```

```bash
git commit -m "Describe what you changed"
```

```bash
git push
```

---

## Part 12 – Common errors and fixes

| Error message | Fix |
|---|---|
| `Author identity unknown` | Do Part 2 |
| `Permission denied (publickey)` | The SSH key isn't on GitHub: redo Part 3 |
| `remote origin already exists` | Run `git remote set-url origin git@github.com:YOUR-USERNAME/dummy-site.git` |
| `Updates were rejected … fetch first` | GitHub has commits you don't. Run `git pull`, then `git push` |
| `CONFLICT (content): Merge conflict in …` | Open the file, keep the lines you want, delete the `<<<<<<<`, `=======` and `>>>>>>>` markers, then `git add .`, `git commit`, `git push` |
| Terminal looks stuck with `:` at the bottom | You're in a viewer: press `q` |
| A text editor opened in Terminal after `git pull` | That's a merge message. Type `:wq` and press Enter to save and close |
