/** Shell uses manual declarations in src/remotes/remotes.d.ts */
export const federationHostDts = {
  consumeTypes: false,
} as const;

/** Remotes do not need to publish @mf-types.zip in local dev */
export const federationRemoteDts = {
  generateTypes: false,
} as const;
