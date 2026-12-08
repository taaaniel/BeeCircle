import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { FormField } from '../../../design-system/molecules';
import { FormLayout } from '../../../design-system/templates';
import { isApiError } from '../../../shared/api';
import { useAppMessages } from '../../../shared/i18n';
import { isMemberFormField, memberFormSchema, type MemberFormValues } from './memberFormSchema';

export interface MemberFormProps {
  title: string;
  defaultValues: MemberFormValues;
  cancelHref: string;
  /** Rejects with ApiError on failure; mapped onto fields or the form-level message. */
  onSubmit: (values: MemberFormValues) => Promise<unknown>;
}

/** Create/edit member form (React Hook Form + Zod) with ProblemDetails error mapping. */
export function MemberForm({ title, defaultValues, cancelHref, onSubmit }: MemberFormProps) {
  const { t } = useAppMessages();
  const m = t.members.form;
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<MemberFormValues>({
    defaultValues,
    resolver: zodResolver(memberFormSchema(m)),
  });

  const submit = handleSubmit(async (values) => {
    try {
      await onSubmit(values);
    } catch (error) {
      const fieldErrors = isApiError(error) ? Object.entries(error.errors ?? {}) : [];
      if (isApiError(error) && error.status === 409 && error.errors?.membershipNumber) {
        setError('membershipNumber', { message: m.duplicateNumber }, { shouldFocus: true });
      } else if (isApiError(error) && error.status === 409) {
        setError('root', { message: m.versionConflict });
      } else if (isApiError(error) && error.status === 400 && fieldErrors.length) {
        for (const [key, messages] of fieldErrors) {
          if (isMemberFormField(key)) setError(key, { message: messages[0] });
          else setError('root', { message: messages[0] });
        }
      } else {
        setError('root', { message: m.failed });
      }
    }
  });

  const field = (name: keyof MemberFormValues) => {
    const { ref, ...rest } = register(name);
    return { ...rest, inputRef: ref, label: m[name], error: errors[name]?.message };
  };

  return (
    <FormLayout
      title={title}
      description={m.description}
      onSubmit={(event) => void submit(event)}
      cancelAction={<Button href={cancelHref}>{m.cancel}</Button>}
      submitAction={
        <Button type="submit" variant="contained" disabled={isSubmitting}>
          {m.save}
        </Button>
      }
    >
      {errors.root?.message && <Alert severity="error">{errors.root.message}</Alert>}
      <FormField {...field('firstName')} required autoComplete="given-name" />
      <FormField {...field('lastName')} required autoComplete="family-name" />
      <FormField {...field('membershipNumber')} required />
      <FormField
        {...field('joinedOn')}
        required
        type="date"
        slotProps={{ inputLabel: { shrink: true } }}
      />
      <FormField {...field('email')} type="email" autoComplete="email" />
      <FormField {...field('phone')} type="tel" autoComplete="tel" helperText={m.phoneHint} />
      <FormField {...field('address')} autoComplete="street-address" />
      <FormField {...field('notes')} multiline minRows={3} />
    </FormLayout>
  );
}
