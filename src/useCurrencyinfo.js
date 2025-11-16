import { useEffect, useState } from "react";

// ✅ Custom hook to get exchange rates
function UseCurrencyInfo(currency = "usd") {
  const [data, setData] = useState({});

  useEffect(() => {
    if (!currency) return;

    const fetchData = async () => {
      try {
        const res = await fetch(
          `https://open.er-api.com/v6/latest/${currency.toUpperCase()}`
        );
        const result = await res.json();

        if (result && result.rates) {
          setData(result.rates);
        } else {
          console.error("Invalid response from API:", result);
        }
      } catch (error) {
        console.error("Failed to fetch currency data:", error);
      }
    };

    fetchData();
  }, [currency]);

  return data;
}

export default UseCurrencyInfo;
