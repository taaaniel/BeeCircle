import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import { useMessages } from '../../i18n';

export interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  /** Accessible name of the field. */
  label?: string;
  placeholder?: string;
}

/** Controlled search input with a search icon and a clear button. */
export function SearchField({ value, onChange, label, placeholder }: SearchFieldProps) {
  const { t } = useMessages();
  return (
    <TextField
      type="search"
      value={value}
      placeholder={placeholder ?? t.searchField.placeholder}
      onChange={(event) => onChange(event.target.value)}
      slotProps={{
        htmlInput: { 'aria-label': label ?? t.searchField.label },
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
          endAdornment: value ? (
            <InputAdornment position="end">
              <IconButton aria-label={t.searchField.clear} edge="end" onClick={() => onChange('')}>
                <ClearIcon />
              </IconButton>
            </InputAdornment>
          ) : undefined,
        },
      }}
    />
  );
}
