declare module 'customer/App' {
  import type { ComponentType } from 'react';
  import type { ShellBridge } from '@mfe/contract';
  const App: ComponentType<{ shellBridge: ShellBridge }>;
  export default App;
}

declare module 'customer/menuConfig' {
  import type { RemoteMenuConfig } from '@mfe/contract';
  export const menuConfig: RemoteMenuConfig;
}

declare module 'insuranceCompanyBasicInfo/App' {
  import type { ComponentType } from 'react';
  import type { ShellBridge } from '@mfe/contract';
  const App: ComponentType<{ shellBridge: ShellBridge }>;
  export default App;
}

declare module 'insuranceCompanyBasicInfo/menuConfig' {
  import type { RemoteMenuConfig } from '@mfe/contract';
  export const menuConfig: RemoteMenuConfig;
}

declare module 'facultative/App' {
  import type { ShellBridge } from '@mfe/contract';
  const mount: (el: HTMLElement, shellBridge: ShellBridge) => () => void;
  export default mount;
}

declare module 'facultative/menuConfig' {
  import type { RemoteMenuConfig } from '@mfe/contract';
  export const menuConfig: RemoteMenuConfig;
}

declare module 'cession/App' {
  import type { ComponentType } from 'react';
  import type { ShellBridge } from '@mfe/contract';
  const App: ComponentType<{ shellBridge: ShellBridge }>;
  export default App;
}

declare module 'cession/menuConfig' {
  import type { RemoteMenuConfig } from '@mfe/contract';
  export const menuConfig: RemoteMenuConfig;
}

declare module 'contractual/App' {
  import type { ComponentType } from 'react';
  import type { ShellBridge } from '@mfe/contract';
  const App: ComponentType<{ shellBridge: ShellBridge }>;
  export default App;
}

declare module 'contractual/menuConfig' {
  import type { RemoteMenuConfig } from '@mfe/contract';
  export const menuConfig: RemoteMenuConfig;
}

declare module 'financial/App' {
  import type { ComponentType } from 'react';
  import type { ShellBridge } from '@mfe/contract';
  const App: ComponentType<{ shellBridge: ShellBridge }>;
  export default App;
}

declare module 'financial/menuConfig' {
  import type { RemoteMenuConfig } from '@mfe/contract';
  export const menuConfig: RemoteMenuConfig;
}

declare module 'treasury/App' {
  import type { ComponentType } from 'react';
  import type { ShellBridge } from '@mfe/contract';
  const App: ComponentType<{ shellBridge: ShellBridge }>;
  export default App;
}

declare module 'treasury/menuConfig' {
  import type { RemoteMenuConfig } from '@mfe/contract';
  export const menuConfig: RemoteMenuConfig;
}
