type RemoteManifest = Record<string, string>;

interface ModuleRemoteConfig {
  type: 'module';
  name: string;
  entry: string;
  entryGlobalName: string;
  shareScope: string;
}

export function buildModuleFederationRemotes(
  manifest: RemoteManifest,
): Record<string, ModuleRemoteConfig> {
  return Object.fromEntries(
    Object.entries(manifest).map(([name, entry]) => [
      name,
      {
        type: 'module',
        name,
        entry,
        entryGlobalName: name,
        shareScope: 'default',
      },
    ]),
  );
}
