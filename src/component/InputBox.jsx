import React from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "USD",
  amountDisabled = false,
  currencyDisabled = false,
}) {
  return (
    <div className="bg-white bg-opacity-10 p-3 rounded text-sm d-flex text-white">
      <div className="w-50">
        <label className="text-light mb-2 d-inline-block">{label}</label>
        <input
          type="number"
          className="form-control bg-transparent text-white border-0 border-bottom py-2"
          placeholder="Amount"
          disabled={amountDisabled}
          value={amount}
          onChange={(e) => onAmountChange?.(Number(e.target.value))}
        />
      </div>

      <div className="w-50 d-flex flex-wrap justify-content-end text-end">
        <p className="text-light mb-2 w-100">Currency</p>
        <select
          className="form-select form-select-sm bg-dark text-white border-0 w-auto"
          value={selectCurrency}
          onChange={(e) => onCurrencyChange?.(e.target.value)}
          disabled={currencyDisabled}
        >
          {currencyOptions.length > 0 ? (
            currencyOptions.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))
          ) : (
            <option disabled>Loading...</option>
          )}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
