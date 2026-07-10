import { Anchor, Breadcrumbs, Text, useDirection } from '@mantine/core';
import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { useTranslation } from '@mfe/i18n/react';
import { useLocale } from '@mfe/i18n/react';
import type { AppGroup, RemoteMenuConfig } from '@mfe/contract';
import { MfeIcon } from '@mfe/icons';
import { buildBreadcrumbs } from '../navigation/buildBreadcrumbs';
import { SHELL_I18N_NAMESPACE } from '../i18n/resources';

interface ShellBreadcrumbsProps {
  pathname: string;
  menuConfigs: RemoteMenuConfig[];
}

export function ShellBreadcrumbs({ pathname, menuConfigs }: ShellBreadcrumbsProps) {
  const { t } = useTranslation(SHELL_I18N_NAMESPACE);
  const { locale } = useLocale();
  const { dir } = useDirection();

  const items = useMemo(
    () =>
      buildBreadcrumbs({
        pathname,
        locale,
        menuConfigs,
        homeLabel: t('home'),
        groupLabels: {
          customer: t('customer'),
          reinsurance: t('reinsurance'),
          accounting: t('accounting'),
        } satisfies Record<AppGroup, string>,
      }),
    [pathname, locale, menuConfigs, t],
  );

  return (
    <Breadcrumbs
      separator={<MfeIcon name={dir === 'rtl' ? 'ChevronLeft' : 'ChevronRight'} size={14} />}
      separatorMargin="xs"
      style={{ flexWrap: 'nowrap', overflow: 'hidden' }}
    >
      {items.map((item) =>
        item.href ? (
          <Anchor component={Link} to={item.href} key={`${item.label}-${item.href}`} size="sm">
            {item.label}
          </Anchor>
        ) : (
          <Text key={item.label} size="sm" fw={500}>
            {item.label}
          </Text>
        ),
      )}
    </Breadcrumbs>
  );
}
