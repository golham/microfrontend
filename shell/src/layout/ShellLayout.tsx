import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AppShell, Box } from '@mantine/core';
import type { AclSystem, AppGroup, RemoteMenuConfig } from '@mfe/contract';
import { GroupRail } from './GroupRail';
import { GroupSubmenu } from './GroupSubmenu';
import { ShellHeader } from './ShellHeader';
import { fetchAccessibleSystems } from '../services/aclService';
import { useShellBridge } from '../bridge/ShellBridgeProvider';
import { REMOTE_REGISTRY } from '../remotes/registry';

const RAIL_WIDTH = 72;
const SUBMENU_WIDTH = 280;

export function ShellLayout() {
  const location = useLocation();
  const bridge = useShellBridge();
  const [systems, setSystems] = useState<AclSystem[]>([]);
  const [activeGroup, setActiveGroup] = useState<AppGroup | null>(null);
  const [submenuCollapsed, setSubmenuCollapsed] = useState(false);
  const [menuConfigs, setMenuConfigs] = useState<RemoteMenuConfig[]>([]);

  useEffect(() => {
    void fetchAccessibleSystems().then(setSystems);
  }, []);

  useEffect(() => {
    const group = REMOTE_REGISTRY.find((r) => location.pathname.startsWith(r.basePath))?.group;
    if (group) {
      setActiveGroup(group);
      void bridge.loadPermissions(group);
      void loadMenuConfigs(group);
    }
  }, [location.pathname, bridge]);

  async function loadMenuConfigs(group: AppGroup) {
    const configs: RemoteMenuConfig[] = [];
    for (const remote of REMOTE_REGISTRY.filter((r) => r.group === group)) {
      try {
        const mod = await remote.loadMenuConfig();
        configs.push(mod.menuConfig);
      } catch {
        configs.push(remote.fallbackMenuConfig);
      }
    }
    setMenuConfigs(configs);
  }

  async function handleGroupSelect(group: AppGroup) {
    setActiveGroup(group);
    setSubmenuCollapsed(false);
    await bridge.loadPermissions(group);
    await loadMenuConfigs(group);
    const first = REMOTE_REGISTRY.find((r) => r.group === group);
    if (first) bridge.navigate(first.basePath);
  }

  const sidebarWidth = submenuCollapsed ? RAIL_WIDTH : RAIL_WIDTH + SUBMENU_WIDTH;

  return (
    <AppShell
      navbar={{ width: sidebarWidth, breakpoint: 'xs' }}
      header={{ height: 60 }}
      padding="lg"
    >
      <AppShell.Navbar p={0}>
        <Box display="flex" h="100%">
          <Box w={RAIL_WIDTH} p="sm" bg="dark.8" style={{ flexShrink: 0 }}>
            <GroupRail
              systems={systems}
              activeGroup={activeGroup}
              onSelect={handleGroupSelect}
            />
          </Box>
          {!submenuCollapsed && (
            <Box
              w={SUBMENU_WIDTH}
              style={{
                flexShrink: 0,
                borderInlineStart: '1px solid var(--mantine-color-default-border)',
              }}
            >
              <GroupSubmenu
                onToggle={() => setSubmenuCollapsed(true)}
                menuConfigs={menuConfigs}
                activeGroup={activeGroup}
                permissions={bridge.getPermissions()}
              />
            </Box>
          )}
        </Box>
      </AppShell.Navbar>

      <AppShell.Header>
        <ShellHeader
          pathname={location.pathname}
          menuConfigs={menuConfigs}
          onToggleSubmenu={() => setSubmenuCollapsed((v) => !v)}
        />
      </AppShell.Header>

      <AppShell.Main bg="var(--mantine-color-body)">
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
