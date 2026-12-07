import TextField, { type TextFieldProps } from '@mui/material/TextField';

export type FormFieldProps = Omit<TextFieldProps, 'label' | 'error' | 'helperText'> & {
  label: string;
  /** Hint shown below the field when there is no error. */
  helperText?: string;
  /** Validation message; when set, the field is marked invalid and the message replaces the hint. */
  error?: string;
};

/** Labelled text input with hint/error message (MUI TextField, styled by the theme). */
export function FormField({ helperText, error, ...props }: FormFieldProps) {
  return <TextField {...props} error={Boolean(error)} helperText={error ?? helperText} />;
}
