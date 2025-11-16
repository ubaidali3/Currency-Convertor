import React, { useState } from "react";
import InputBox from "./component/InputBox";
import UseCurrencyInfo from "./useCurrencyinfo";

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("PKR");

  const currencyData = UseCurrencyInfo(fromCurrency);
  const currencyOptions = Object.keys(currencyData);
  const convertedAmount = amount * (currencyData[toCurrency] || 0);

  return (
    <div
      className="vh-100 d-flex align-items-center justify-content-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1561414927-6d86591d0c4f')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="p-5 rounded shadow-lg"
        style={{
          backdropFilter: "blur(15px)",
          backgroundColor: "rgba(255, 255, 255, 0.15)",
          width: "400px",
        }}
      >
        <h3 className="text-center text-white mb-4">💱 Currency Converter</h3>

        {/* From Currency */}
        <InputBox
          label="From"
          amount={amount}
          onAmountChange={setAmount}
          onCurrencyChange={setFromCurrency}
          currencyOptions={currencyOptions}
          selectCurrency={fromCurrency}
        />

        {/* To Currency */}
        <div className="my-3 text-center">
          <button
            className="btn btn-outline-light btn-sm"
            onClick={() => {
              const temp = fromCurrency;
              setFromCurrency(toCurrency);
              setToCurrency(temp);
            }}
          >
            Swap ⬇️⬆️
          </button>
        </div>

        <InputBox
          label="To"
          amount={convertedAmount.toFixed(2)}
          onCurrencyChange={setToCurrency}
          currencyOptions={currencyOptions}
          selectCurrency={toCurrency}
          amountDisabled
        />

        <p className="text-center text-light mt-4 mb-0">
          {amount} {fromCurrency} ={" "}
          <strong className="text-white">
            {convertedAmount.toFixed(2)} {toCurrency}
          </strong>
        </p>
      </div>
    </div>
  );
}

export default App;
