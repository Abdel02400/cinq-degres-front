/* eslint-disable prettier/prettier */
import {
  createContext,
  useReducer,
  useEffect,
  type PropsWithChildren,
  type Dispatch,
  type ReactElement,
} from 'react';
import { themes } from '@config/themes';

type ThemesContextStateType = { darkMode: boolean };
type ThemesContextType = keyof typeof themes;

const localStorageTheme = localStorage.getItem('theme');
const prefersLightTheme = window.matchMedia('(prefers-color-scheme: light)');
const initialStateValue =
  (localStorageTheme === null && !prefersLightTheme) || localStorageTheme === themes.DARKMODE;
const initialState: ThemesContextStateType = { darkMode: initialStateValue };

const themeReducer = (state: ThemesContextStateType, action: { type: ThemesContextType }) => {
  switch (action.type) {
  case themes.LIGHTMODE:
    document.body.classList.add('theme-light');
    if (document.body.classList.contains('theme-dark'))
      document.body.classList.remove('theme-dark');
    localStorage.setItem('theme', themes.LIGHTMODE);
    return { darkMode: false };
  case themes.DARKMODE:
    document.body.classList.add('theme-dark');
    if (document.body.classList.contains('theme-light'))
      document.body.classList.remove('theme-light');
    localStorage.setItem('theme', themes.DARKMODE);
    return { darkMode: true };
  default:
    return state;
  }
};

// eslint-disable-next-line react-refresh/only-export-components
export const ThemesContext = createContext<{
  state: ThemesContextStateType;
  dispatch: Dispatch<{ type: ThemesContextType }>;
}>({
  state: initialState,
  dispatch: () => null,
});

export function ThemesProvider({ children }: PropsWithChildren): ReactElement {
  const [state, dispatch] = useReducer(themeReducer, initialState);

  useEffect(() => {
    if (state.darkMode) dispatch({ type: themes.DARKMODE });
    else dispatch({ type: themes.LIGHTMODE });
  }, []);

  return <ThemesContext.Provider value={{ state, dispatch }}>{children}</ThemesContext.Provider>;
}
