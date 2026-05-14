# DevOps Sample Project

A minimal DevOps sample project using:
- `git` for version control
- `GitHub` for repository hosting
- `Docker` for containerization
- `GitHub Actions` for CI and Docker build validation

## What is included
- `src/` small Node.js HTTP app
- `test/` built-in Node.js test runner
- `Dockerfile` container build definition
- `.github/workflows/ci.yml` GitHub Actions workflow
- `docker-compose.yml` local compose testing

## Tools used
- `git` for version control
- `GitHub` for repository hosting and collaboration
- `Docker` for containerization and reproducible builds
- `GitHub Actions` for CI/CD automation

## Performance notes
- CI caches Node dependencies with `actions/cache`
- Docker uses buildx cache in GitHub Actions for faster container rebuilds

## Local development
1. Clone the repo or create it locally.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the app:
   ```bash
   npm start
   ```
4. Open `http://localhost:8080`

## Docker
Build the image:
```bash
docker build -t devops-sample-project .
```
Run the container:
```bash
docker run --rm -p 8080:8080 devops-sample-project
```

## GitHub Actions
This project includes a CI workflow that runs on `push` and `pull_request`:
- installs Node.js
- runs `npm install`
- runs `npm test`
- builds the Docker image

## Git setup
Initialize the repository locally:
```bash
git init
git add .
git commit -m "Initial DevOps sample project"
```

## Optional: Docker Compose
```bash
docker compose up --build
```
