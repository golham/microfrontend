import { Route } from 'react-router-dom';
import { RemoteErrorBoundary } from './RemoteErrorBoundary';
import { RemoteAppWrapper } from './RemoteAppWrapper';
import { AngularRemoteHost } from './AngularRemoteHost';
import { REMOTE_REGISTRY } from './remoteDefinitions';

export { REMOTE_REGISTRY } from './remoteDefinitions';

export const remoteRouteElements = REMOTE_REGISTRY.map((remote) => (
  <Route
    key={remote.name}
    path={`${remote.basePath.replace(/^\//, '')}/*`}
    element={
      <RemoteErrorBoundary remoteName={remote.name}>
        {remote.type === 'angular' ? (
          <AngularRemoteHost remote={remote} />
        ) : (
          <RemoteAppWrapper remote={remote} />
        )}
      </RemoteErrorBoundary>
    }
  />
));
