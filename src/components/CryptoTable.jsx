import React from "react";
import useFetch from "../hooks/useFetch";
import { useCurrency } from "../context/CurrencyContext";

const coins = ["bitcoin", "ethereum", "dogecoin"];

export default function CryptoTable() {
  const { currency } = useCurrency();
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${coins.join(
    ","
  )}&vs_currencies=${currency}`;

  const { data, loading, error } = useFetch(url, 10000);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <table className="crypto-table">
      <thead>
        <tr>
          <th>Coin</th>
          <th>Price ({currency.toUpperCase()})</th>
        </tr>
      </thead>
      <tbody>
        {coins.map((coin) => (
          <tr key={coin}>
            <td>{coin.toUpperCase()}</td>
            <td>{data[coin][currency]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
