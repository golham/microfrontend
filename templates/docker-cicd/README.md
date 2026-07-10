# Copy these files to each polyrepo root:
# - Dockerfile
# - nginx.conf
# - .github/workflows/ci.yml
#
# Shell-specific: copy config/remotes.manifest.{env}.json at build time
# Remote-specific: ensure remoteEntry.js is emitted to dist root
