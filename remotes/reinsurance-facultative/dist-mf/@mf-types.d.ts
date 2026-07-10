
    export type RemoteKeys = 'REMOTE_ALIAS_IDENTIFIER/App' | 'REMOTE_ALIAS_IDENTIFIER/menuConfig';
    type PackageType<T> = T extends 'REMOTE_ALIAS_IDENTIFIER/menuConfig' ? typeof import('REMOTE_ALIAS_IDENTIFIER/menuConfig') :T extends 'REMOTE_ALIAS_IDENTIFIER/App' ? typeof import('REMOTE_ALIAS_IDENTIFIER/App') :any;