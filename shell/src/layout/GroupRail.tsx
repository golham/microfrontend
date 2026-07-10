import { ActionIcon, Stack, Tooltip, useDirection } from '@mantine/core';
import { useTranslation } from '@mfe/i18n/react';
import type { AclSystem, AppGroup } from '@mfe/contract';
import { MfeIcon, type MfeIconName } from '@mfe/icons';
import { SHELL_I18N_NAMESPACE } from '../i18n/resources';

const GROUP_ICONS: Record<AppGroup, MfeIconName> = {
  customer: 'Users',
  reinsurance: 'Shield',
  accounting: 'Wallet',
};

interface GroupRailProps {
  systems: AclSystem[];
  activeGroup: AppGroup | null;
  onSelect: (group: AppGroup) => void;
}

export function GroupRail({ systems, activeGroup, onSelect }: GroupRailProps) {
  const { t } = useTranslation(SHELL_I18N_NAMESPACE);
  const { dir } = useDirection();

  return (
    <Stack gap="sm" align="center" component="nav" aria-label="Application groups">
      {systems.map((system) => {
        const isActive = activeGroup === system.group;
        return (
          <Tooltip
            key={system.id}
            label={t(system.group)}
            position={dir === 'rtl' ? 'left' : 'right'}
            withArrow
          >
            <ActionIcon
              size={46}
              radius="md"
              variant={isActive ? 'filled' : 'subtle'}
              color={isActive ? 'indigo' : 'gray'}
              onClick={() => onSelect(system.group)}
              aria-label={t(system.group)}
              style={{
                color: isActive ? undefined : 'var(--mantine-color-gray-4)',
              }}
            >
              <MfeIcon name={GROUP_ICONS[system.group]} size={22} />
            </ActionIcon>
          </Tooltip>
        );
      })}
    </Stack>
  );
}
