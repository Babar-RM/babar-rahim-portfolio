# Babar Rahim — Personal Portfolio

A responsive personal portfolio made with **HTML, CSS, and vanilla JavaScript**. It does not need React, Node.js, npm, or a build step. It can be hosted as a static website on Vercel.

## 1. Understand the folder structure

```text
babar-rahim-portfolio/
│
├── index.html              # Website content and page sections
│
├── assets/
│   ├── css/
│   │   └── style.css       # Colors, layout, fonts, responsive design
│   │
│   └── js/
│       └── main.js         # Mobile menu, scroll animation, footer year
│
├── .gitignore              # Files Git should not upload
└── README.md               # Project notes and setup instructions
```

### What each file does

- **index.html:** The structure and content. Edit your name, biography, education, experience, project descriptions, and links here.
- **assets/css/style.css:** The design. The `:root` section near the top contains the main theme colors and fonts. CSS comments divide the file into sections.
- **assets/js/main.js:** The interactive behavior. It is split into three numbered parts and includes comments explaining each step.
- **README.md:** Instructions and project information for GitHub visitors.

## 2. Run the website on your computer

1. Extract the ZIP file.
2. Open the extracted `babar-rahim-portfolio` folder in Visual Studio Code.
3. In VS Code, open **Extensions** and install **Live Server** (if it is not already installed).
4. Right-click `index.html` and select **Open with Live Server**.
5. Your browser should open the website. When you edit and save a file, the browser refreshes automatically.

You can also double-click `index.html` to open it, but Live Server is more convenient while editing.

## 3. Upload the project to GitHub — step by step

### Step A — Create a new repository

1. Open <https://github.com/new> and sign in to GitHub.
2. Repository name: `babar-rahim-portfolio`.
3. Description: `My personal developer portfolio website`.
4. Choose **Public** if you want recruiters and visitors to view the source code.
5. Do not select options to add a README, `.gitignore`, or license because this project already contains its own README and `.gitignore`.
6. Click **Create repository**.
7. Keep the new repository page open. GitHub will show its URL, similar to `https://github.com/Babar-RM/babar-rahim-portfolio.git`.

### Step B — Open the project terminal

1. Open the project folder in VS Code.
2. Select **Terminal → New Terminal** from the top menu.
3. Make sure the terminal is inside the `babar-rahim-portfolio` folder. You can check with:

```bash
pwd
```

### Step C — Run these Git commands one by one

First, initialize Git:

```bash
git init
```

Add all project files to Git:

```bash
git add .
```

Create your first commit:

```bash
git commit -m "Initial portfolio website"
```

Rename the branch to `main`:

```bash
git branch -M main
```

Connect your local folder to the GitHub repository. Replace the URL below with the exact URL shown on your GitHub repository page:

```bash
git remote add origin https://github.com/Babar-RM/babar-rahim-portfolio.git
```

Push your code to GitHub:

```bash
git push -u origin main
```

If Git asks you to sign in, complete the browser sign-in or GitHub authentication prompt. Do not share your password or access token with anyone.

### Step D — Confirm the upload

Refresh your GitHub repository page. You should see `index.html`, `assets`, `README.md`, and `.gitignore`.

## 4. Deploy the website on Vercel for free

Vercel's **Hobby plan is free** and includes Git integration and automatic deployments. Its terms limit Hobby use to personal and non-commercial projects. Check the current limits and terms before using it for a commercial client website.

1. Open <https://vercel.com/signup> and sign in using **Continue with GitHub**.
2. Authorize Vercel to access the GitHub repository you just created. You can grant access to all repositories or only the portfolio repository.
3. In Vercel, choose **Add New → Project**.
4. Find `babar-rahim-portfolio` in the GitHub repository list and click **Import**.
5. Configure the project as follows:
   - **Project Name:** `babar-rahim-portfolio`
   - **Framework Preset:** `Other`
   - **Root Directory:** `./`
   - **Build Command:** leave empty / override disabled
   - **Output Directory:** leave empty / default
   - **Install Command:** leave empty / default
6. Click **Deploy**.
7. Wait for the deployment to finish. Vercel will show a website URL, for example `babar-rahim-portfolio.vercel.app` (the exact URL may differ).
8. Open that URL and check the website on desktop and mobile.

No environment variables, backend, build command, or npm installation are needed for this static HTML/CSS/JavaScript site.

## 5. How to update the live website later

After changing and testing your files in VS Code, run:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

Because Vercel is connected to GitHub, pushing a new commit automatically triggers a new deployment. The production website updates after the deployment succeeds.

## 6. Where to make common changes

| What you want to change | File to edit |
|---|---|
| Name, introduction, about text | `index.html` |
| Internship details | `index.html` |
| Project names, descriptions, GitHub links | `index.html` |
| Education and certifications | `index.html` |
| Main colors and fonts | `assets/css/style.css` → `:root` |
| Mobile layout and spacing | `assets/css/style.css` → media query sections |
| Mobile navigation behavior | `assets/js/main.js` → section 1 |
| Scroll reveal behavior | `assets/js/main.js` → section 2 |

## Content accuracy notes

- Profile, education, skills, certifications, and Coderatory internship are based on the supplied resume.
- Featured repositories are Agentify, Nexora, and SENTRIX from `github.com/Babar-RM`.
- Agentify is shown once; its repository README also refers to it as CodePulse AI.
- SENTRIX is described with its current development status. Planned components are not described as completed.
- No CV download button or CV file is included.
