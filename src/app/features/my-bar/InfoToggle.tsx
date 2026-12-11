import React, { useState } from 'react';
import Info from '../../components/svg/Info';

interface InfoToggleProps {
  label: string;
  helpId: string;
  children: React.ReactNode;
}

export function InfoToggle({ label, helpId, children }: InfoToggleProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div>
        <label>{label}</label>&nbsp;
        <button
          className="form-info-button"
          type="button"
          aria-expanded={open}
          aria-controls={helpId}
          aria-label={`About ${label}`}
          onClick={() => {
            setOpen((value) => !value);
          }}
        >
          <Info title="help" />
        </button>
      </div>
      {open ? (
        <p id={helpId} className="form-help">
          {children}
        </p>
      ) : null}
    </>
  );
}
