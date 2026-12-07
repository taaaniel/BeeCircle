import Add from '@mui/icons-material/Add';
import NotificationsOutlined from '@mui/icons-material/NotificationsOutlined';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import CircularProgress from '@mui/material/CircularProgress';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import LinearProgress from '@mui/material/LinearProgress';
import Link from '@mui/material/Link';
import MenuItem from '@mui/material/MenuItem';
import Radio from '@mui/material/Radio';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import preview from '#storybook/preview';

/**
 * MUI primitives used directly (no wrappers) — styled only by the BeeCircle theme.
 * Layout here is story-only.
 */
function Primitives() {
  return (
    <Stack spacing={3}>
      <Typography variant="h3">Przyciski</Typography>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <Button variant="contained">Główny przycisk</Button>
        <Button variant="outlined">Dodatkowy przycisk</Button>
        <Button>Tekstowy</Button>
        <Button variant="contained" startIcon={<Add />}>
          Dodaj członka
        </Button>
        <Button variant="contained" disabled>
          Niedostępny
        </Button>
        <Button variant="contained" loading>
          Zapisywanie
        </Button>
        <Tooltip title="Powiadomienia">
          <IconButton aria-label="Powiadomienia">
            <NotificationsOutlined />
          </IconButton>
        </Tooltip>
      </Stack>
      <Divider />
      <Typography variant="h3">Pola formularza</Typography>
      <Stack spacing={2} sx={{ maxWidth: 420 }}>
        <TextField label="Imię i nazwisko" defaultValue="Jan Kowalski" />
        <TextField
          label="E-mail"
          error
          helperText="Podaj poprawny adres e-mail"
          defaultValue="jan@"
        />
        <TextField label="Notatka" multiline minRows={3} />
        <TextField select label="Rola" defaultValue="member">
          <MenuItem value="member">Członek</MenuItem>
          <MenuItem value="treasurer">Skarbnik</MenuItem>
        </TextField>
        <TextField label="Nr członkowski" disabled defaultValue="00124" />
      </Stack>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <FormControlLabel control={<Checkbox defaultChecked />} label="Zgoda na powiadomienia" />
        <FormControlLabel control={<Radio checked />} label="Wszyscy członkowie" />
        <FormControlLabel control={<Switch defaultChecked />} label="Tryb offline" />
      </Stack>
      <Divider />
      <Typography variant="h3">Postęp i ładowanie</Typography>
      <LinearProgress variant="determinate" value={64} aria-label="Opłacone składki" />
      <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
        <CircularProgress aria-label="Ładowanie" />
        <Skeleton variant="rounded" width={240} height={56} />
      </Stack>
      <Link href="#">Zobacz wszystkie</Link>
    </Stack>
  );
}

const meta = preview.meta({ title: 'Atoms/MUI Primitives', component: Primitives });

export const Light = meta.story({});
export const Dark = meta.story({ globals: { theme: 'dark' } });
