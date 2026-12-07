import { useId, type FormEventHandler, type ReactNode } from 'react';
import Typography from '@mui/material/Typography';
import { HeadingGroup, PageTitle } from '../PageHeading.styles';
import { ActionsBar, Fields, FormRoot } from './FormLayout.styles';

export interface FormLayoutProps {
  title: string;
  description?: string;
  /** Usually React Hook Form's `handleSubmit(...)`. */
  onSubmit: FormEventHandler<HTMLFormElement>;
  /** Submit button (`type="submit"`). */
  submitAction: ReactNode;
  cancelAction?: ReactNode;
  /** Form fields. */
  children: ReactNode;
}

/** Form page: heading, fields and an actions bar that stays visible at the bottom while scrolling. */
export function FormLayout({
  title,
  description,
  onSubmit,
  submitAction,
  cancelAction,
  children,
}: FormLayoutProps) {
  const titleId = useId();
  return (
    <FormRoot aria-labelledby={titleId} noValidate onSubmit={onSubmit}>
      <HeadingGroup>
        <PageTitle id={titleId}>{title}</PageTitle>
        {description && (
          <Typography variant="body2" color="textSecondary">
            {description}
          </Typography>
        )}
      </HeadingGroup>
      <Fields>{children}</Fields>
      <ActionsBar>
        {cancelAction}
        {submitAction}
      </ActionsBar>
    </FormRoot>
  );
}
