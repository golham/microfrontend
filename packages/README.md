# @mfe Shared Packages

Publish to the local Verdaccio registry:

```bash
npm run registry:start
npm run build:packages
npm publish -w @mfe/contract
npm publish -w @mfe/auth-client
npm publish -w @mfe/theme
npm publish -w @mfe/i18n
```

In CI/CD, point `@mfe:registry` to your Nexus/GitLab Package Registry.
