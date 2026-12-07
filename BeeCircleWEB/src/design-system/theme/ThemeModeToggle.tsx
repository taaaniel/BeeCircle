import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { useColorScheme } from '@mui/material/styles';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import SettingsBrightnessOutlined from '@mui/icons-material/SettingsBrightnessOutlined';
import { useMessages } from '../i18n';

type Mode = 'system' | 'light' | 'dark';

const options: { value: Mode; Icon: typeof LightModeOutlined }[] = [
  { value: 'light', Icon: LightModeOutlined },
  { value: 'dark', Icon: DarkModeOutlined },
  { value: 'system', Icon: SettingsBrightnessOutlined },
];

/** Theme mode switch: light, dark or follow the system setting. */
export function ThemeModeToggle() {
  const { mode, setMode } = useColorScheme();
  const { t } = useMessages();
  // `mode` is undefined before the scheme is resolved.
  if (!mode) return null;

  return (
    <ToggleButtonGroup
      value={mode}
      exclusive
      aria-label={t.themeMode.label}
      onChange={(_, next: Mode | null) => next && setMode(next)}
    >
      {options.map(({ value, Icon }) => (
        <ToggleButton key={value} value={value}>
          <Icon fontSize="small" />
          {t.themeMode[value]}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
