import { useState } from "react";

export default function Input({ type = "text", label, title }) {
  const [value, setValue] = useState("");
  return (
    <div>
      <label htmlFor={title}>{label}</label>
      <input
        value={value}
        type={type}
        name={title}
        id={title}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
}
