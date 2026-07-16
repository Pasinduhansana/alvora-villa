"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { exchangeRate } from "@/data/villaData";

const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState("LKR");

  const format = useMemo(() => {
    return (priceLKR) => {
      if (currency === "USD") {
        const usd = priceLKR / exchangeRate;
        return `USD ${usd.toLocaleString("en-US", {
          maximumFractionDigits: 0,
        })}`;
      }
      return `LKR ${priceLKR.toLocaleString("en-US")}`;
    };
  }, [currency]);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, format }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}
