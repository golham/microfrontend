/** Shell already declares remote modules in src/remotes/remotes.d.ts */
export const hostFederationDts = {
  consumeTypes: false,
} as const;

/** Remotes don't need to publish @mf-types.zip in local dev */
export const remoteFederationDts = {
  generateTypes: false,
} as const;
