/** MF DTS is disabled in dev; shell uses shell/src/remotes/remotes.d.ts instead. */
export const hostFederationOptions = {
  dts: {
    consumeTypes: false,
  },
  dev: {
    disableDynamicRemoteTypeHints: true,
  },
} as const;

export const remoteFederationOptions = {
  dts: {
    generateTypes: false,
  },
} as const;
