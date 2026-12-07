import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { useColorScheme } from '@mui/material/styles';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import SettingsBrightnessOutlined from '@mui/icons-material/SettingsBrightnessOutlined';

type Mode = 'system' | 'light' | 'dark';

const options: { value: Mode; label: string; Icon: typeof LightModeOutlined }[] = [
  { value: 'light', label: 'Jasny', Icon: LightModeOutlined },
  { value: 'dark', label: 'Ciemny', Icon: DarkModeOutlined },
  { value: 'system', label: 'Systemowy', Icon: SettingsBrightnessOutlined },
];

/** Theme mode switch: light, dark or follow the system setting. */
export function ThemeModeToggle() {
  const { mode, setMode } = useColorScheme();
  // `mode` is undefined before the scheme is resolved.
  if (!mode) return null;

  return (
    <ToggleButtonGroup
      value={mode}
      exclusive
      aria-label="Motyw"
      onChange={(_, next: Mode | null) => next && setMode(next)}
    >
      {options.map(({ value, label, Icon }) => (
        <ToggleButton key={value} value={value}>
          <Icon fontSize="small" />
          {label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
