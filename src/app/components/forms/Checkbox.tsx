import React from 'react';

interface CheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
}

export default function Checkbox({
  id,
  checked,
  onChange,
  label,
}: CheckboxProps) {
  return (
    <label className="checkbox-label">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => {
          onChange(e.target.checked);
        }}
      />
      <div className="checkbox-label__indicator" />
      {label}
    </label>
  );
}
