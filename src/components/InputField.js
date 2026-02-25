import React, { useState } from "react";

/*
  InputField
  - Stateful input
  - Хранит локальное value
  - Передаёт наверх (name, value) через onChange
*/
const InputField = ({ label, type, name, placeholder, onChange }) => {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    const nextValue = e.target.value;

    setValue(nextValue);
    onChange(name, nextValue);
  };

  return (
    <div className="input-field">
      <label>{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={handleChange}
      />
    </div>
  );
};

export default InputField;
