import React from 'react';

interface SelectProps {
  id?: string;
  name?: string;
  className?: string;
  value: string;
  options: [string, string][];
  onChange: (value: string) => void;
}

export default function Select({ id, value, options, onChange }: SelectProps) {
  return (
    <select
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      {options.map(([key, label]) => (
        <option key={key} value={key}>
          {label}
        </option>
      ))}
    </select>
  );
}
