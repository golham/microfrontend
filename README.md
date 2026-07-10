# MicroFrontend Platform

Polyrepo-style microfrontend workspace for insurance applications.

## Structure

```
packages/                 @mfe/* shared libraries (publish to Verdaccio)
shell/                    React Module Federation host (port 5000)
customer/                 React remote (port 5001)
remotes/                  All microfrontend remotes
  insurance-company-basic-info/  port 5002
  financial/              port 5003
  treasury/               port 5004
  reinsurance-facultative/       Angular remote POC (port 5005)
  cession/                port 5006
  contractual/            port 5007
templates/docker-cicd/  Per-repo Docker + CI template
configs/ingress/        Subdomain ingress per environment
```

## Run everything together

```bash
# 1. Install dependencies
npm install

# 2. Build shared packages (required once, or after package changes)
npm run build:packages

# 3. Start shell + all remotes in parallel
npm run dev:all
```

Open **http://localhost:5000**

### Dev login (without SSO)

In development, the shell shows a **Dev Login** screen instead of redirecting to SSO.
Click **Continue with Dev Login** to enter the app.

For manual token setup (optional):

```js
localStorage.setItem('auth_access_token', 'dev-token');
localStorage.setItem('auth_refresh_token', 'dev-refresh');
localStorage.setItem('auth_expires_at', String(Date.now() + 3600000));
location.reload();
```

### Run individually

| Command | App | Port |
|---------|-----|------|
| `npm run dev:shell` | Shell host | 5000 |
| `npm run dev:customer` | Customer remote | 5001 |
| `npm run dev -w @mfe/insurance-company-basic-info` | Insurance company | 5002 |
| `npm run dev -w @mfe/financial` | Financial | 5003 |
| `npm run dev -w @mfe/treasury` | Treasury | 5004 |
| `npm run dev -w @mfe/reinsurance-facultative` | Reinsurance facultative | 5005 |
| `npm run dev -w @mfe/cession` | Cession | 5006 |
| `npm run dev -w @mfe/contractual` | Contractual | 5007 |

**Important:** Remotes must be running before the shell loads them. Use `npm run dev:all` to start all at once.

## Production build

```bash
npm run build:all
```

## Private npm registry

```bash
npm run registry:start
npm publish -w @mfe/contract
npm publish -w @mfe/auth-client
npm publish -w @mfe/theme
npm publish -w @mfe/i18n
```
