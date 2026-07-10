import { ActionIcon, Button, Group, Tooltip } from '@mantine/core';
import { useTranslation } from '@mfe/i18n/react';
import { useAuth } from '@mfe/auth-client/react';
import { useLocale } from '@mfe/i18n/react';
import { MfeIcon } from '@mfe/icons';
import { useTheme } from '@mfe/theme';
import type { RemoteMenuConfig } from '@mfe/contract';
import { ShellBreadcrumbs } from './ShellBreadcrumbs';
import { SHELL_I18N_NAMESPACE } from '../i18n/resources';

const SSO_URL = import.meta.env.VITE_SSO_URL ?? 'http://localhost:4000';

interface ShellHeaderProps {
  pathname: string;
  menuConfigs: RemoteMenuConfig[];
  onToggleSubmenu: () => void;
}

export function ShellHeader({ pathname, menuConfigs, onToggleSubmenu }: ShellHeaderProps) {
  const { t } = useTranslation(SHELL_I18N_NAMESPACE);
  const auth = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();

  function handleLogout() {
    auth.clearTokens();
    if (import.meta.env.DEV) {
      window.location.href = '/';
      return;
    }
    window.location.href = SSO_URL;
  }

  return (
    <Group h="100%" px="md" justify="space-between" wrap="nowrap" gap="md">
      <Group gap="md" wrap="nowrap" style={{ flex: 1, minWidth: 0 }}>
        <Tooltip label={t('collapseMenu')}>
          <ActionIcon variant="subtle" color="gray" size="lg" onClick={onToggleSubmenu}>
            <MfeIcon name="Menu" size={18} />
          </ActionIcon>
        </Tooltip>
        <ShellBreadcrumbs pathname={pathname} menuConfigs={menuConfigs} />
      </Group>

      <Group gap="xs" wrap="nowrap" style={{ flexShrink: 0 }}>
        <Tooltip label={t('language')}>
          <Button variant="light" color="gray" size="compact-sm" onClick={toggleLocale}>
            {locale === 'fa' ? 'EN' : 'FA'}
          </Button>
        </Tooltip>

        <Tooltip label={t('theme')}>
          <ActionIcon variant="light" color="gray" size="lg" onClick={toggleTheme}>
            <MfeIcon name={theme === 'dark' ? 'Sun' : 'Moon'} size={18} />
          </ActionIcon>
        </Tooltip>

        <Button
          variant="light"
          color="red"
          size="compact-sm"
          leftSection={<MfeIcon name="LogOut" size={16} />}
          onClick={handleLogout}
        >
          {t('logout')}
        </Button>
      </Group>
    </Group>
  );
}
