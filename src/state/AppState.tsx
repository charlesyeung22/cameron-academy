import { createContext, use, useCallback, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { audio } from '../lib/audio';
import { applyResult, newProfile, type Outcome, type SessionResult } from '../lib/progress';
import { load, save } from '../lib/storage';
import type { Profile, SavedData, Settings, SubjectId } from '../types';

export type Route =
  | { name: 'welcome' }
  | { name: 'profiles' }
  | { name: 'hub' }
  | { name: 'modules'; subject: SubjectId }
  | { name: 'quiz'; subject: SubjectId; moduleId: string; key: number }
  | { name: 'rapid'; key: number }
  | { name: 'complete'; result: SessionResult; outcome: Omit<Outcome, 'profile'> }
  | { name: 'settings' };

interface State {
  data: SavedData;
  activeId: string | null;
  route: Route;
}

type Action =
  | { type: 'route'; route: Route }
  | { type: 'select'; id: string | null }
  | { type: 'upsert'; profile: Profile }
  | { type: 'delete'; id: string }
  | { type: 'settings'; patch: Partial<Settings> };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'route':
      return { ...state, route: action.route };
    case 'select':
      return { ...state, activeId: action.id };
    case 'upsert': {
      const exists = state.data.profiles.some((p) => p.id === action.profile.id);
      const profiles = exists
        ? state.data.profiles.map((p) => (p.id === action.profile.id ? action.profile : p))
        : [...state.data.profiles, action.profile];
      return { ...state, data: { ...state.data, profiles } };
    }
    case 'delete':
      return {
        ...state,
        activeId: state.activeId === action.id ? null : state.activeId,
        data: { ...state.data, profiles: state.data.profiles.filter((p) => p.id !== action.id) },
      };
    case 'settings':
      return { ...state, data: { ...state.data, settings: { ...state.data.settings, ...action.patch } } };
  }
}

function init(): State {
  const data = load();
  const route: Route = data.profiles.length ? { name: 'profiles' } : { name: 'welcome' };
  return { data, activeId: null, route };
}

interface AppApi {
  profiles: Profile[];
  profile: Profile | null;
  settings: Settings;
  route: Route;
  navigate: (route: Route, opts?: { replace?: boolean }) => void;
  back: () => void;
  createProfile: (name: string, avatar: string) => void;
  updateProfile: (profile: Profile) => void;
  deleteProfile: (id: string) => void;
  selectProfile: (id: string | null) => void;
  finishSession: (result: SessionResult) => void;
  updateSettings: (patch: Partial<Settings>) => void;
}

const AppContext = createContext<AppApi | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, init);
  const { data, activeId, route } = state;
  const profile = data.profiles.find((p) => p.id === activeId) ?? null;

  useEffect(() => save(data), [data]);

  // Keep the browser / iPad back gesture in sync with in-app navigation.
  useEffect(() => {
    history.replaceState({ route }, '');
    const onPop = (e: PopStateEvent) => {
      const r = (e.state as { route?: Route } | null)?.route;
      if (r) dispatch({ type: 'route', route: r });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Apply accessibility preferences to the document.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.motion = data.settings.motion;
    root.dataset.text = data.settings.textSize;
    audio.sfx = data.settings.sfx;
  }, [data.settings]);

  // Never strand the child on a screen that needs a profile.
  useEffect(() => {
    const needsProfile = !['welcome', 'profiles'].includes(route.name);
    if (needsProfile && !profile) dispatch({ type: 'route', route: { name: 'profiles' } });
  }, [route.name, profile]);

  const navigate = useCallback((next: Route, opts?: { replace?: boolean }) => {
    if (opts?.replace) history.replaceState({ route: next }, '');
    else history.pushState({ route: next }, '');
    dispatch({ type: 'route', route: next });
    window.scrollTo({ top: 0 });
  }, []);

  const api = useMemo<AppApi>(
    () => ({
      profiles: data.profiles,
      profile,
      settings: data.settings,
      route,
      navigate,
      back: () => history.back(),
      createProfile: (name, avatar) => {
        const p = newProfile(name, avatar);
        dispatch({ type: 'upsert', profile: p });
      },
      updateProfile: (p) => dispatch({ type: 'upsert', profile: p }),
      deleteProfile: (id) => dispatch({ type: 'delete', id }),
      selectProfile: (id) => {
        dispatch({ type: 'select', id });
        if (id) {
          audio.setMusic(data.settings.music);
          navigate({ name: 'hub' });
        } else {
          audio.setMusic(false);
          navigate({ name: 'profiles' });
        }
      },
      finishSession: (result) => {
        if (!profile) return;
        const { profile: updated, ...outcome } = applyResult(profile, result);
        dispatch({ type: 'upsert', profile: updated });
        navigate({ name: 'complete', result, outcome }, { replace: true });
      },
      updateSettings: (patch) => {
        dispatch({ type: 'settings', patch });
        if ('music' in patch) audio.setMusic(!!patch.music);
      },
    }),
    [data, profile, route, navigate],
  );

  return <AppContext value={api}>{children}</AppContext>;
}

export function useApp(): AppApi {
  const ctx = use(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}

/** For screens that are only rendered with an active profile. */
export function useProfile(): Profile {
  const { profile } = useApp();
  if (!profile) throw new Error('No active profile');
  return profile;
}
