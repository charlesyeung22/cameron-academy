import { lazy, Suspense } from 'react';
import { useApp } from './state/AppState';

// The question bank is the bulk of the app, so it loads with the lesson screen.
const Quiz = lazy(() => import('./screens/Quiz').then((m) => ({ default: m.Quiz })));
import { Welcome } from './screens/Welcome';
import { Profiles } from './screens/Profiles';
import { Hub } from './screens/Hub';
import { Modules } from './screens/Modules';
import { Complete } from './screens/Complete';
import { Settings } from './screens/Settings';

export function App() {
  const { route, profile } = useApp();

  if (route.name === 'welcome') return <Welcome />;
  if (route.name === 'profiles' || !profile) return <Profiles />;

  switch (route.name) {
    case 'hub':
      return <Hub />;
    case 'modules':
      return <Modules key={route.subject} subject={route.subject} />;
    case 'quiz':
      return (
        <Suspense>
          <Quiz key={route.key} mode="module" subject={route.subject} moduleId={route.moduleId} />
        </Suspense>
      );
    case 'rapid':
      return (
        <Suspense>
          <Quiz key={route.key} mode="rapid" />
        </Suspense>
      );
    case 'complete':
      return <Complete result={route.result} outcome={route.outcome} />;
    case 'settings':
      return <Settings />;
  }
}
