# NVD Dependency Check — Test Project

A minimal Node.js project for testing the **OWASP Dependency Check** GitHub Actions pipeline. It contains intentionally outdated/vulnerable dependencies so the scanner has something real to catch.

---

## 📁 Project Structure

```
nvd-dependency-check-test/
├── .github/
│   └── workflows/
│       └── dependency-check.yml   ← CI/CD pipeline
├── src/
│   ├── index.js                   ← Express app
│   └── index.test.js              ← Jest unit tests
├── public/                        ← Static files
├── .eslintrc.json
├── .gitignore
├── package.json                   ← Intentionally vulnerable deps
└── README.md
```

---

## 🐛 Intentionally Vulnerable Dependencies

These packages are pinned to old versions to trigger CVE findings:

| Package | Version | Known Issues |
|---|---|---|
| `axios` | 0.21.1 | CVE-2021-3749 (ReDoS), SSRF |
| `lodash` | 4.17.20 | CVE-2021-23337 (Command Injection) |
| `minimist` | 1.2.5 | CVE-2021-44906 (Prototype Pollution) |
| `node-fetch` | 2.6.1 | CVE-2022-0235 (Information Exposure) |
| `jsonwebtoken` | 8.5.1 | CVE-2022-23529 (Injection) |
| `multer` | 1.4.4 | CVE-2022-24434 (DoS) |
| `moment` | 2.29.1 | CVE-2022-24785 (Path Traversal) |

> ⚠️ These are for **testing only**. Do not use these versions in production.

---

## 🚀 Setup & Run Locally

```bash
# Clone and install
git clone <your-repo-url>
cd nvd-dependency-check-test
npm install

# Start the server
npm start

# Run tests
npm test
```

---

## 🔐 GitHub Secret Required

Before the pipeline runs, add your NVD API key to GitHub:

1. Go to your repo → **Settings → Secrets and variables → Actions**
2. Click **New repository secret**
3. Name: `NVD_API_KEY`
4. Value: your NVD API key from https://nvd.nist.gov/developers/request-an-api-key

---

## ⚙️ Pipeline Behavior

| Event | Trigger |
|---|---|
| Push to `main/master/develop` | Runs full scan |
| Pull Request to `main/master/develop` | Runs full scan, blocks merge on findings |

| Outcome | Result |
|---|---|
| No vulnerabilities (CVSS ≥ 1) | ✅ Pipeline passes |
| Any vulnerability found | ❌ Pipeline fails, PR blocked |
| Report | Always uploaded as artifact (30 days) |

---

## 📊 Viewing the Report

1. Go to **Actions** tab in GitHub
2. Click the workflow run
3. Scroll to **Artifacts**
4. Download `dependency-check-report-<run-number>`
5. Open `dependency-check-report.html` in a browser

---

## 🔧 Adjusting Severity Threshold

In `.github/workflows/dependency-check.yml`, change `--failOnCVSS`:

```yaml
--failOnCVSS 1    # Fail on ANY vulnerability
--failOnCVSS 4    # Fail on Medium and above
--failOnCVSS 7    # Fail on High and Critical only
--failOnCVSS 9    # Fail on Critical only
```
# trigger
