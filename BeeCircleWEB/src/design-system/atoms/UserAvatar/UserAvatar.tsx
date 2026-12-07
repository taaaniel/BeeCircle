import { getInitials } from './getInitials';
import { SizedAvatar } from './UserAvatar.styles';

export interface UserAvatarProps {
  name: string;
  /** Photo URL; initials are shown when it is missing. */
  src?: string;
  /** Diameter in px. */
  size?: number;
}

/** Member avatar: photo or initials, labelled with the member's name. */
export function UserAvatar({ name, src, size = 44 }: UserAvatarProps) {
  return (
    <SizedAvatar src={src} alt={name} size={size} role="img" aria-label={name}>
      {getInitials(name)}
    </SizedAvatar>
  );
}
