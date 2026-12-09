import { createContext, useContext } from 'react';

const CityBuilderContext = createContext(null);

export function CityBuilderProvider({ value, children }) {
  return (
    <CityBuilderContext.Provider value={value}>
      {children}
    </CityBuilderContext.Provider>
  );
}

export function useCityBuilder() {
  const context = useContext(CityBuilderContext);
  if (!context) {
    throw new Error('useCityBuilder must be used within a CityBuilderProvider');
  }
  return context;
}
