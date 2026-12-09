import { useId } from 'react';
export const useFieldIds = (id?: string) => { const auto = useId(); const base = id ?? `eff${auto.replace(/:/g, '')}`; return { id: base, helper: `${base}-helper` }; };
