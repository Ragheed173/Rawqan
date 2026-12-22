import type { SyntheticEvent } from 'react';

/** A photo that fails to load leaves a tidy text row, not an empty box. */
export const hideBroken = (e: SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.style.display = 'none';
};
