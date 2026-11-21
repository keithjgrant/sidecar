import React from 'react';
import styled from 'styled-components';

type Option = string | [string, string];

interface ButtonGroupProps {
  value: string;
  name?: string;
  options: Option[];
  onChange: (value: string) => void;
}

export default function ButtonGroup({
  value,
  options,
  onChange,
}: ButtonGroupProps) {
  return (
    <div className="radio-pill">
      {options.map((option) => {
        const [val, label] = Array.isArray(option) ? option : [option, option];
        return (
          <button
            className="radio-button"
            key={val}
            disabled={value === val}
            onClick={(e) => {
              e.preventDefault();
              onChange(val);
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
