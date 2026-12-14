'use client';

import { createContext, useContext } from 'react';

type FieldControlProps = {
  id?: string;
  'aria-invalid'?: boolean;
  'aria-describedby'?: string;
};

export const FieldContext = createContext<FieldControlProps>({});

export function useFieldControlProps() {
  return useContext(FieldContext);
}
