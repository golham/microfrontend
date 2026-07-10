import { Center, Stack, Text, ThemeIcon, Title } from '@mantine/core';
import { useTranslation } from '@mfe/i18n/react';
import { MfeIcon } from '@mfe/icons';
import { SHELL_I18N_NAMESPACE } from '../i18n/resources';

export function HomePage() {
  const { t } = useTranslation(SHELL_I18N_NAMESPACE);

  return (
    <Center mih="60vh">
      <Stack align="center" gap="md">
        <ThemeIcon size={64} radius="xl" variant="light" color="indigo">
          <MfeIcon name="Building" size={32} />
        </ThemeIcon>
        <Title order={2}>{t('welcome')}</Title>
        <Text c="dimmed" size="lg">
          {t('selectApp')}
        </Text>
      </Stack>
    </Center>
  );
}
