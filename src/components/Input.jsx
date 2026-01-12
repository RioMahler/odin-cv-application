import { useState } from "react";

export default function Input({ onChange, value, type = "text", label, name }) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>
      <input
        type={type}
        name={name}
        id={name}
        onChange={onChange}
        value={value}
      />
    </div>
  );
}
