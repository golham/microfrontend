import type { AppGroup, Locale, RemoteMenuConfig } from '@mfe/contract';
import { REMOTE_REGISTRY } from '../remotes/registry';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BuildBreadcrumbsOptions {
  pathname: string;
  locale: Locale;
  groupLabels: Record<AppGroup, string>;
  homeLabel: string;
  menuConfigs: RemoteMenuConfig[];
}

function findRemoteForPath(pathname: string) {
  return [...REMOTE_REGISTRY]
    .sort((a, b) => b.basePath.length - a.basePath.length)
    .find(
      (remote) =>
        pathname === remote.basePath || pathname.startsWith(`${remote.basePath}/`),
    );
}

function findMenuConfig(
  remoteAppId: string,
  menuConfigs: RemoteMenuConfig[],
) {
  return (
    menuConfigs.find((config) => config.appId === remoteAppId) ??
    REMOTE_REGISTRY.find((remote) => remote.appId === remoteAppId)?.fallbackMenuConfig
  );
}

function getGroupEntryPath(group: AppGroup) {
  return REMOTE_REGISTRY.find((remote) => remote.group === group)?.basePath;
}

function pushItem(items: BreadcrumbItem[], label: string, href?: string) {
  const previous = items.at(-1);
  if (previous?.label === label && previous.href === href) {
    return;
  }
  items.push({ label, href });
}

export function buildBreadcrumbs({
  pathname,
  locale,
  groupLabels,
  homeLabel,
  menuConfigs,
}: BuildBreadcrumbsOptions): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [{ label: homeLabel, href: '/' }];

  if (pathname === '/') {
    return [{ label: homeLabel }];
  }

  const remote = findRemoteForPath(pathname);
  if (!remote) {
    return [{ label: homeLabel }];
  }

  const menuConfig = findMenuConfig(remote.appId, menuConfigs);
  if (!menuConfig) {
    return [{ label: homeLabel }];
  }

  const groupLabel = groupLabels[remote.group];
  const groupHref = getGroupEntryPath(remote.group);
  pushItem(items, groupLabel, groupHref);

  const appLabel = menuConfig.label[locale];
  const showAppCrumb =
    remote.basePath !== groupHref || appLabel !== groupLabel;

  if (showAppCrumb) {
    pushItem(items, appLabel, remote.basePath);
  }

  const matchedRoute = menuConfig.routes.find((route) => {
    const routePath = `${remote.basePath}/${route.path}`;
    return pathname === routePath || pathname.startsWith(`${routePath}/`);
  });

  if (matchedRoute) {
    const routePath = `${remote.basePath}/${matchedRoute.path}`;
    pushItem(items, matchedRoute.label[locale], routePath);
  }

  const current = items.at(-1);
  if (current) {
    current.href = undefined;
  }

  return items;
}
