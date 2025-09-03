import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, User, UserPreferences } from '../types';

interface AppStore extends AppState {
  // Actions
  setOnline: (isOnline: boolean) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  setUser: (user: User | null) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setLanguage: (language: 'tr' | 'en') => void;
  setBiometricEnabled: (enabled: boolean) => void;
  setLastSync: (timestamp: string | null) => void;
  setPendingSyncCount: (count: number) => void;
  updateUserPreferences: (preferences: Partial<UserPreferences>) => void;
  resetStore: () => void;
  logout: () => void;
  toggleBiometric: () => void;
}

const initialState: AppState = {
  isOnline: true,
  isAuthenticated: false,
  user: null,
  theme: 'system',
  language: 'tr',
  biometricEnabled: false,
  lastSync: null,
  pendingSyncCount: 0,
};

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setOnline: (isOnline) => set({ isOnline }),
      
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      
      setUser: (user) => set({ user }),
      
      setTheme: (theme) => set({ theme }),
      
      setLanguage: (language) => set({ language }),
      
      setBiometricEnabled: (enabled) => set({ biometricEnabled: enabled }),
      
      setLastSync: (timestamp) => set({ lastSync: timestamp }),
      
      setPendingSyncCount: (count) => set({ pendingSyncCount: count }),
      
      updateUserPreferences: (preferences) => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: {
              ...currentUser,
              preferences: {
                ...currentUser.preferences,
                ...preferences,
              },
            },
          });
        }
      },
      
      resetStore: () => set(initialState),
      
      logout: () => set({ isAuthenticated: false, user: null, biometricEnabled: false }),
      
      toggleBiometric: () => set((state) => ({ biometricEnabled: !state.biometricEnabled })),
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
        biometricEnabled: state.biometricEnabled,
        user: state.user,
      }),
    }
  )
);

// Selectors
export const useIsOnline = () => useAppStore((state) => state.isOnline);
export const useIsAuthenticated = () => useAppStore((state) => state.isAuthenticated);
export const useUser = () => useAppStore((state) => state.user);
export const useTheme = () => useAppStore((state) => state.theme);
export const useLanguage = () => useAppStore((state) => state.language);
export const useBiometricEnabled = () => useAppStore((state) => state.biometricEnabled);
export const useLastSync = () => useAppStore((state) => state.lastSync);
export const usePendingSyncCount = () => useAppStore((state) => state.pendingSyncCount);
export const useUserPreferences = () => useAppStore((state) => state.user?.preferences);
