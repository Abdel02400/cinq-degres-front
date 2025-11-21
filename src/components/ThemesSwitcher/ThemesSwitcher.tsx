import { useContext, type ReactElement } from 'react';
import SunIcon from '@components/icons/SunIcon';
import MoonIcon from '@components/icons/MoonIcon';
import { ThemesContext } from '@providers/ThemesProvider';
import { themes } from '@config/themes';

function ThemesSwitcher(): ReactElement {
  const themesContext = useContext(ThemesContext);
  const isDarkMode = themesContext.state.darkMode;

  const toggleTheme = () =>
    themesContext.dispatch({ type: isDarkMode ? themes.LIGHTMODE : themes.DARKMODE });

  return (
    <div className={`theme-switcher${isDarkMode ? ' theme-switcher__dark' : ''}`}>
      <div className='theme-switcher__display' onClick={toggleTheme}>
        <div className='theme-switcher__circle'>
          <SunIcon />
          <MoonIcon />
        </div>
      </div>
    </div>
  );
}

export default ThemesSwitcher;
