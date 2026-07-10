# Remaining React Remotes

Generated from the `customer` reference remote using:

```bash
node scripts/scaffold-react-remote.mjs <name> <port> <group> <basePath>
```

| Remote | Port | Group | MF name |
|--------|------|-------|---------|
| insurance-company-basic-info | 5002 | customer | insuranceCompanyBasicInfo |
| financial | 5003 | accounting | financial |
| treasury | 5004 | accounting | treasury |

Copy `templates/docker-cicd/` Dockerfile and nginx.conf into each remote repo for deployment.
