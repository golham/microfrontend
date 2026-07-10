import { useEffect } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';
import { Center, Loader, Stack, Text } from '@mantine/core';
import { useTranslation } from '@mfe/i18n/react';
import { parseCallbackTokens } from '@mfe/auth-client';
import { useAuth } from '@mfe/auth-client/react';
import { SHELL_I18N_NAMESPACE } from '../i18n/resources';

export function AuthCallback() {
  const { t } = useTranslation(SHELL_I18N_NAMESPACE);
  const [params] = useSearchParams();
  const auth = useAuth();

  useEffect(() => {
    const tokens = parseCallbackTokens(params.toString());
    if (tokens) {
      auth.setTokens(tokens);
    }
  }, [auth, params]);

  if (auth.isAuthenticated()) {
    return <Navigate to="/" replace />;
  }

  return (
    <Center mih="100vh">
      <Stack align="center" gap="md">
        <Loader color="indigo" type="dots" />
        <Text c="dimmed">{t('authProcessing')}</Text>
      </Stack>
    </Center>
  );
}
