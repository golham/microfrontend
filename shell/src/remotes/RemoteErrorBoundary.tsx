import { Component, type ReactNode } from 'react';
import { Button, Center, Stack, Title } from '@mantine/core';
import { i18n } from '@mfe/i18n';
import { SHELL_I18N_NAMESPACE } from '../i18n/resources';

interface Props {
  children: ReactNode;
  remoteName: string;
}

interface State {
  hasError: boolean;
}

export class RemoteErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <Center mih="50vh">
          <Stack align="center" gap="md">
            <Title order={3}>
              {i18n.t(`${SHELL_I18N_NAMESPACE}:remoteLoadFailed`, { name: this.props.remoteName })}
            </Title>
            <Button variant="light" onClick={() => this.setState({ hasError: false })}>
              {i18n.t('common:retry')}
            </Button>
          </Stack>
        </Center>
      );
    }
    return this.props.children;
  }
}
