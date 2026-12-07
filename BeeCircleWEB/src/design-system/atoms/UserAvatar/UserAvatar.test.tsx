import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { getInitials } from './getInitials';
import { UserAvatar } from './UserAvatar';

describe('UserAvatar', () => {
  it('builds Polish initials from up to two name parts', () => {
    expect(getInitials('jan kowalski')).toBe('JK');
    expect(getInitials('  Łucja  Żak-Nowak Ewa ')).toBe('ŁŻ');
    expect(getInitials('Anna')).toBe('A');
  });

  it('shows initials labelled with the full name', () => {
    renderWithProviders(<UserAvatar name="Anna Nowak" />);
    expect(screen.getByRole('img', { name: 'Anna Nowak' })).toHaveTextContent('AN');
  });
});
