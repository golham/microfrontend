import { InjectionToken } from '@angular/core';
import type { ShellBridge } from '@mfe/contract';

export const SHELL_BRIDGE = new InjectionToken<ShellBridge>('SHELL_BRIDGE');
