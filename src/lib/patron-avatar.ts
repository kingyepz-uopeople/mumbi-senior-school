export type PatronGender = 'female' | 'male';

export const PATRON_AVATAR_ICONS = {
  female: '/icons/avatars/woman-user-circle.svg',
  male: '/icons/avatars/man-user-circle.svg',
} as const;

const FEMALE_PREFIX = /^(Mrs|Ms|Miss|Madam)\.?(?:\s|$)/i;
const MALE_PREFIX = /^(Mr)\.?(?:\s|$)/i;
const TITLE_PREFIX = /^(Mrs|Ms|Miss|Madam|Mr|Dr|Rev|Prof)\.?\s+/i;

export function inferPatronGender(
  name: string,
  explicit?: PatronGender | null
): PatronGender | null {
  if (explicit === 'female' || explicit === 'male') return explicit;
  const trimmed = name.trim();
  if (FEMALE_PREFIX.test(trimmed)) return 'female';
  if (MALE_PREFIX.test(trimmed)) return 'male';
  return null;
}

export function patronInitials(name: string): string {
  const withoutTitle = name.trim().replace(TITLE_PREFIX, '');
  const letters = withoutTitle
    .split(/\s+/)
    .map((part) => part[0])
    .filter((char): char is string => !!char && /[A-Za-z]/.test(char));
  return letters.slice(0, 2).join('').toUpperCase();
}

export type PatronAvatarSource =
  | { kind: 'photo'; src: string }
  | { kind: 'icon'; src: string }
  | { kind: 'initials'; initials: string };

export function resolvePatronAvatar({
  patron,
  image,
  gender,
}: {
  patron: string;
  image?: string | null;
  gender?: PatronGender | null;
}): PatronAvatarSource {
  if (image) return { kind: 'photo', src: image };
  const inferred = inferPatronGender(patron, gender);
  if (inferred) {
    return { kind: 'icon', src: PATRON_AVATAR_ICONS[inferred] };
  }
  return { kind: 'initials', initials: patronInitials(patron) || '?' };
}
