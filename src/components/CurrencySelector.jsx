import React from "react";
import { useCurrency } from "../context/CurrencyContext";

export default function CurrencySelector() {
  const { currency, toggleCurrency } = useCurrency();

  return (
    <select value={currency} onChange={(e) => toggleCurrency(e.target.value)}>
      <option value="usd">USD</option>
      <option value="inr">INR</option>
      <option value="gbp">GBP</option>
    </select>
  );
}
