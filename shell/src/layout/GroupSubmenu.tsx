import { useEffect, useMemo, useState } from 'react';
import {
  ActionIcon,
  Divider,
  NavLink,
  ScrollArea,
  Stack,
  Text,
  useDirection,
  type NavLinkProps,
} from '@mantine/core';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLocale, useTranslation } from '@mfe/i18n/react';
import type { AppGroup, MenuRouteItem, RemoteMenuConfig } from '@mfe/contract';
import { MfeIcon } from '@mfe/icons';
import { hasPermission } from '../services/aclService';
import { SHELL_I18N_NAMESPACE } from '../i18n/resources';

interface GroupSubmenuProps {
  onToggle: () => void;
  menuConfigs: RemoteMenuConfig[];
  activeGroup: AppGroup | null;
  permissions: string[];
}

function normalizePath(path: string) {
  if (path.length > 1 && path.endsWith('/')) {
    return path.replace(/\/+$/, '');
  }
  return path;
}

function matchesMenuPath(pathname: string, menuPath: string) {
  const current = normalizePath(pathname);
  const target = normalizePath(menuPath);
  return current === target || current.startsWith(`${target}/`);
}

function findActiveRoutePath(pathname: string, basePath: string, routes: MenuRouteItem[]) {
  let activePath: string | null = null;

  for (const route of routes) {
    const routePath = `${basePath}/${route.path}`;
    if (matchesMenuPath(pathname, routePath)) {
      if (!activePath || routePath.length > activePath.length) {
        activePath = routePath;
      }
    }
  }

  return activePath;
}

function menuNavLinkProps(active: boolean): Pick<NavLink, 'active' | 'variant' | 'color'> {
  return {
    active,
    variant: active ? 'light' : 'subtle',
    color: active ? 'indigo' : 'gray',
  };
}

interface SubmenuNavLinkProps extends Omit<NavLinkProps, 'active'> {
  to: string;
  active: boolean;
}

function SubmenuNavLink({ to, active, onClick, ...props }: SubmenuNavLinkProps) {
  const navigate = useNavigate();

  return (
    <NavLink
      {...menuNavLinkProps(active)}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) {
          return;
        }
        navigate(to);
      }}
    />
  );
}

export function GroupSubmenu({
  onToggle,
  menuConfigs,
  activeGroup,
  permissions,
}: GroupSubmenuProps) {
  const { t } = useTranslation(SHELL_I18N_NAMESPACE);
  const { locale } = useLocale();
  const location = useLocation();
  const [openedApps, setOpenedApps] = useState<Record<string, boolean>>({});

  const pathname = normalizePath(location.pathname);

  useEffect(() => {
    setOpenedApps((current) => {
      const next = { ...current };
      for (const config of menuConfigs) {
        if (matchesMenuPath(pathname, config.basePath)) {
          next[config.appId] = true;
        }
      }
      return next;
    });
  }, [pathname, menuConfigs]);

  const visibleMenuConfigs = useMemo(
    () =>
      menuConfigs.map((config) => ({
        config,
        routes: config.routes.filter(
          (route) => !route.permission || hasPermission(permissions, route.permission),
        ),
      })),
    [menuConfigs, permissions],
  );

  if (!activeGroup) {
    return null;
  }

  return (
    <Stack gap={0} h="100%">
      <GroupSubmenuHeader
        onToggle={onToggle}
        title={t(activeGroup)}
        collapseLabel={t('collapseMenu')}
      />
      <Divider />
      <ScrollArea flex={1} p="sm" type="auto">
        <Stack gap={4}>
          {visibleMenuConfigs.map(({ config, routes }) => {
            const activeRoutePath = findActiveRoutePath(pathname, config.basePath, routes);
            const isAppActive = matchesMenuPath(pathname, config.basePath);
            const isAppRootActive = pathname === normalizePath(config.basePath);
            const hasChildren = routes.length > 0;

            if (!hasChildren) {
              return (
                <SubmenuNavLink
                  key={config.appId}
                  to={config.basePath}
                  active={isAppActive}
                  label={config.label[locale]}
                  leftSection={<MfeIcon name={config.icon} size={18} />}
                />
              );
            }

            return (
              <NavLink
                key={config.appId}
                {...menuNavLinkProps(isAppRootActive)}
                label={config.label[locale]}
                leftSection={<MfeIcon name={config.icon} size={18} />}
                opened={openedApps[config.appId] ?? isAppActive}
                onChange={(opened) =>
                  setOpenedApps((current) => ({ ...current, [config.appId]: opened }))
                }
                childrenOffset="md"
                keepMounted
              >
                {routes.map((route) => {
                  const routePath = `${config.basePath}/${route.path}`;
                  const isRouteActive = activeRoutePath === normalizePath(routePath);

                  return (
                    <SubmenuNavLink
                      key={route.path}
                      to={routePath}
                      active={isRouteActive}
                      label={route.label[locale]}
                      leftSection={
                        route.icon ? <MfeIcon name={route.icon} size={14} /> : undefined
                      }
                    />
                  );
                })}
              </NavLink>
            );
          })}
        </Stack>
      </ScrollArea>
    </Stack>
  );
}

function GroupSubmenuHeader({
  onToggle,
  title,
  collapseLabel,
}: {
  onToggle: () => void;
  title: string;
  collapseLabel: string;
}) {
  return (
    <Stack gap={0} px="md" py="sm">
      <GroupSubmenuTitleRow onToggle={onToggle} title={title} collapseLabel={collapseLabel} />
    </Stack>
  );
}

function GroupSubmenuTitleRow({
  onToggle,
  title,
  collapseLabel,
}: {
  onToggle: () => void;
  title: string;
  collapseLabel: string;
}) {
  const { dir } = useDirection();
  const collapseIcon = dir === 'rtl' ? 'ChevronRight' : 'ChevronLeft';

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Text fw={600} size="sm" c="dimmed" tt="uppercase" lts={0.4}>
        {title}
      </Text>
      <ActionIcon
        variant="subtle"
        color="gray"
        onClick={onToggle}
        aria-label={collapseLabel}
      >
        <MfeIcon name={collapseIcon} size={18} />
      </ActionIcon>
    </div>
  );
}
