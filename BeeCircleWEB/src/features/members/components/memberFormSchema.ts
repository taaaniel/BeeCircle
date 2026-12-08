import { z } from 'zod';
import type { AppMessages } from '../../../shared/i18n';
import type { MemberDto, MemberInputDto } from '../api';

type FormMessages = AppMessages['members']['form'];

const PHONE = /^(\+?[\d\s-]{6,20})?$/;

/** Create/edit member form; messages come from the active locale. */
export const memberFormSchema = (f: FormMessages) =>
  z.object({
    firstName: z.string().trim().min(1, f.required),
    lastName: z.string().trim().min(1, f.required),
    membershipNumber: z.string().trim().min(1, f.required),
    joinedOn: z.string().min(1, f.required).pipe(z.iso.date(f.invalidDate)),
    email: z
      .string()
      .trim()
      .pipe(z.union([z.literal(''), z.email(f.invalidEmail)])),
    phone: z.string().trim().regex(PHONE, f.invalidPhone),
    address: z.string().trim(),
    notes: z.string().trim(),
  });

export type MemberFormValues = z.infer<ReturnType<typeof memberFormSchema>>;
export const MEMBER_FORM_FIELDS = [
  'firstName',
  'lastName',
  'membershipNumber',
  'joinedOn',
  'email',
  'phone',
  'address',
  'notes',
] as const satisfies readonly (keyof MemberFormValues)[];

export const isMemberFormField = (key: string): key is keyof MemberFormValues =>
  (MEMBER_FORM_FIELDS as readonly string[]).includes(key);

export const emptyMemberForm: MemberFormValues = {
  firstName: '',
  lastName: '',
  membershipNumber: '',
  joinedOn: '',
  email: '',
  phone: '',
  address: '',
  notes: '',
};

export const toMemberFormValues = (member: MemberDto): MemberFormValues => ({
  firstName: member.firstName,
  lastName: member.lastName,
  membershipNumber: member.membershipNumber,
  joinedOn: member.joinedOn,
  email: member.email ?? '',
  phone: member.phone ?? '',
  address: member.address ?? '',
  notes: member.notes ?? '',
});

/** Form values → request body; empty optional fields become `null`; `beeColonyCount` is kept. */
export const toMemberInput = (
  values: MemberFormValues,
  beeColonyCount: number | null = null,
): MemberInputDto => ({
  firstName: values.firstName,
  lastName: values.lastName,
  membershipNumber: values.membershipNumber,
  joinedOn: values.joinedOn,
  email: values.email || null,
  phone: values.phone || null,
  address: values.address || null,
  beeColonyCount,
  notes: values.notes || null,
});
