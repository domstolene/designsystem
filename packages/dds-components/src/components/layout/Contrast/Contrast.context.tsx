import { createContext, useContext } from 'react';

export const ContrastContext = createContext(false);

export const useIsInContrast = () => useContext(ContrastContext);
