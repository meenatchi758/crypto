import { createContext, useState, useContext } from "react";

const CurrencyContext = createContext();

export const useCurrency = () => useContext(CurrencyContext);

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState("usd");

  const toggleCurrency = (newCurrency) => setCurrency(newCurrency);

  return (
    <CurrencyContext.Provider value={{ currency, toggleCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}
