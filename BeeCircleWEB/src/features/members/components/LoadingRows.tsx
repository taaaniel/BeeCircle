import { PlainList, RowSkeleton } from './members.styles';

/** Placeholder rows while data loads; announced via `label`. */
export function LoadingRows({ label, count = 5 }: { label: string; count?: number }) {
  return (
    <PlainList aria-label={label} aria-busy>
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>
          <RowSkeleton variant="rounded" />
        </li>
      ))}
    </PlainList>
  );
}
