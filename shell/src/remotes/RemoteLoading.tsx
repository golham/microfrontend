import { Center, Loader, Stack, Text } from '@mantine/core';
import { useTranslation } from '@mfe/i18n/react';
import { SHELL_I18N_NAMESPACE } from '../i18n/resources';

export function RemoteLoading() {
  const { t } = useTranslation(SHELL_I18N_NAMESPACE);

  return (
    <Center mih="50vh">
      <Stack align="center" gap="md">
        <Loader color="indigo" type="dots" size="lg" />
        <Text c="dimmed">{t('loading')}</Text>
      </Stack>
    </Center>
  );
}
