import {
  Box,
  Button,
  Center,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  Title,
  useMantineColorScheme,
} from '@mantine/core';
import { useTranslation } from '@mfe/i18n/react';
import { useAuth } from '@mfe/auth-client/react';
import { MfeIcon } from '@mfe/icons';
import { SHELL_I18N_NAMESPACE } from '../i18n/resources';

export function DevLoginPage() {
  const { t } = useTranslation(SHELL_I18N_NAMESPACE);
  const auth = useAuth();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';

  function handleDevLogin() {
    auth.setTokens({
      accessToken: 'dev-token',
      refreshToken: 'dev-refresh',
      expiresAt: Date.now() + 3600 * 1000,
      tokenType: 'Bearer',
    });
    window.location.reload();
  }

  return (
    <Box
      style={{
        minHeight: '100vh',
        background: isDark
          ? 'linear-gradient(145deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)'
          : 'linear-gradient(145deg, #eef2ff 0%, #e0e7ff 50%, #f8fafc 100%)',
      }}
    >
      <Center mih="100vh" p="md">
        <Paper shadow="xl" radius="lg" p="xl" w="100%" maw={420} withBorder>
          <Stack gap="lg">
            <Stack gap="xs" align="center">
              <ThemeIcon size={56} radius="xl" variant="light" color="indigo">
                <MfeIcon name="Shield" size={28} />
              </ThemeIcon>
              <Title order={2} ta="center">
                {t('devLoginTitle')}
              </Title>
              <Text c="dimmed" size="sm" ta="center">
                {t('devLoginDescription')}
              </Text>
            </Stack>
            <Button size="md" fullWidth onClick={handleDevLogin}>
              {t('devLoginButton')}
            </Button>
          </Stack>
        </Paper>
      </Center>
    </Box>
  );
}
