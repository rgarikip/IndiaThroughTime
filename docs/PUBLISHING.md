# Publishing to GitHub

This directory is not currently an initialized Git repository. The following process creates one and publishes it to your GitHub account.

## 1. Review what will be published

Run `./check_linux.sh` or `.\check_windows.bat`, then review the project files:

```bash
find . -maxdepth 2 -type f | sort
```

Do not publish credentials, API keys, personal documents, virtual environments, caches, build directories, or generated executables.

## 2. Confirm the license

The repository includes the MIT License for the original project code and documentation. External basemaps, imagery, elevation tiles, fonts, publications, and datasets retain their respective licenses and attribution requirements.

## 3. Initialize and commit locally

```bash
git init
git branch -M main
git add .
git status --short --ignored
git commit -m "Initial public release"
```

Inspect `git status` before committing. You should not see `.venv-*`, `node_modules`, `cache`, `build`, `dist`, or executable files.

## 4. Create an empty GitHub repository

On GitHub:

1. Select **New repository**.
2. Choose the name `IndiaThroughTime`.
3. Add a description and choose Public or Private.
4. Do **not** initialize it with another README, `.gitignore`, or license.
5. Create it and copy its HTTPS or SSH URL.

## 5. Add the remote and push

HTTPS:

```bash
git remote add origin https://github.com/rgarikip/IndiaThroughTime.git
git remote -v
git push -u origin main
```

SSH:

```bash
git remote add origin git@github.com:rgarikip/IndiaThroughTime.git
git remote -v
git push -u origin main
```

GitHub does not accept an account password for Git operations over HTTPS. Use a browser credential flow, personal access token, Git Credential Manager, SSH, or GitHub CLI.

## Alternative: GitHub CLI

```bash
gh auth login
gh repo create IndiaThroughTime --public --source=. --remote=origin --push
```

Use `--private` instead of `--public` if desired.

## 6. Configure the repository

- Confirm the **Validate** workflow passes under Actions.
- Add topics such as `history`, `india`, `leaflet`, `pyvista`, `digital-humanities`, and `education`.
- Enable Issues if you want public corrections and suggestions.
- Add a social-preview image.
- Protect `main` if other people will contribute.
- Use GitHub Releases for Windows executables instead of committing binaries.

## Publishing the browser atlas as a website

GitHub Pages can host static files, but the atlas lives in a subdirectory and uses external tile services. A dedicated deployment workflow should publish `historical-atlas/` as the site root. The local launcher remains the supported method until that workflow is added.

## Updating later

```bash
git status
git add .
git commit -m "Describe the change"
git push
```
