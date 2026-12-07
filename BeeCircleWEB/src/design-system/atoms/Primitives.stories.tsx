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
      <Typography variant="h3">Buttons</Typography>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <Button variant="contained">Primary button</Button>
        <Button variant="outlined">Secondary button</Button>
        <Button>Text</Button>
        <Button variant="contained" startIcon={<Add />}>
          Add member
        </Button>
        <Button variant="contained" disabled>
          Unavailable
        </Button>
        <Button variant="contained" loading>
          Saving
        </Button>
        <Tooltip title="Notifications">
          <IconButton aria-label="Notifications">
            <NotificationsOutlined />
          </IconButton>
        </Tooltip>
      </Stack>
      <Divider />
      <Typography variant="h3">Form fields</Typography>
      <Stack spacing={2} sx={{ maxWidth: 420 }}>
        <TextField label="Full name" defaultValue="John Smith" />
        <TextField
          label="Email"
          error
          helperText="Enter a valid email address"
          defaultValue="john@"
        />
        <TextField label="Note" multiline minRows={3} />
        <TextField select label="Role" defaultValue="member">
          <MenuItem value="member">Member</MenuItem>
          <MenuItem value="treasurer">Treasurer</MenuItem>
        </TextField>
        <TextField label="Member no." disabled defaultValue="00124" />
      </Stack>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <FormControlLabel control={<Checkbox defaultChecked />} label="Allow notifications" />
        <FormControlLabel control={<Radio checked />} label="All members" />
        <FormControlLabel control={<Switch defaultChecked />} label="Offline mode" />
      </Stack>
      <Divider />
      <Typography variant="h3">Progress and loading</Typography>
      <LinearProgress variant="determinate" value={64} aria-label="Fees paid" />
      <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
        <CircularProgress aria-label="Loading" />
        <Skeleton variant="rounded" width={240} height={56} />
      </Stack>
      <Link href="#">See all</Link>
    </Stack>
  );
}

const meta = preview.meta({ title: 'Atoms/MUI Primitives', component: Primitives });

export const Light = meta.story({});
export const Dark = meta.story({ globals: { theme: 'dark' } });
