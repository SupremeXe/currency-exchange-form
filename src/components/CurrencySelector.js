import React, { useState } from "react";

/*
  CurrencySelector
  - Stateful selector + amount
  - При изменении валюты/суммы вызывает onCurrencyChange(currency, amount)
*/
const CurrencySelector = ({ onCurrencyChange }) => {
  const [currency, setCurrency] = useState("USD");
  const [amount, setAmount] = useState("");

  const handleCurrencyChange = (e) => {
    const nextCurrency = e.target.value;

    setCurrency(nextCurrency);
    onCurrencyChange(nextCurrency, amount);
  };

  const handleAmountChange = (e) => {
    const nextAmount = e.target.value;

    setAmount(nextAmount);
    onCurrencyChange(currency, nextAmount);
  };

  return (
    <div className="currency-selector">
      <label>Валюта</label>
      <select value={currency} onChange={handleCurrencyChange}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="RUB">RUB</option>
      </select>

      <label>Сумма</label>
      <input
        type="number"
        value={amount}
        onChange={handleAmountChange}
        placeholder="Введите сумму"
      />
    </div>
  );
};

export default CurrencySelector;
