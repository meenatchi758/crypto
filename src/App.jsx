import React from "react";
import { CurrencyProvider } from "./context/CurrencyContext";
import CryptoTable from "./components/CryptoTable";
import CurrencySelector from "./components/CurrencySelector";
import "./index.css";

function App() {
  return (
    <CurrencyProvider>
      <div className="app">
        <h1>💹 Crypto Price Tracker</h1>
        <CurrencySelector />
        <CryptoTable />
      </div>
    </CurrencyProvider>
  );
}

export default App;
