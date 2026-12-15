import React from 'react';

interface CheckboxProps {
  id?: string;
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
  alignRight?: boolean;
}

export default function Checkbox({
  id,
  checked,
  indeterminate,
  onChange,
  label,
  alignRight,
}: CheckboxProps) {
  return (
    <label className="checkbox-label" data-align-right={alignRight}>
      <input
        id={id}
        type="checkbox"
        checked={checked && !indeterminate}
        onChange={(e) => {
          onChange(e.target.checked);
        }}
        data-indeterminate={indeterminate}
      />
      <div className="checkbox-label__indicator" />
      {label}
    </label>
  );
}
