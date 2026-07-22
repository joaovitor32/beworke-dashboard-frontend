'use client';

import { useEffect, useState } from 'react';

import { SearchField as SearchFieldComponent } from '@heroui/react';

type SearchInputProps = {
  label?: string;
  placeholder?: string;
  defaultValue?: string;
  debounceMs?: number;
  onChange: (value: string) => void;
  'aria-label'?: string;
};

export function SearchInput({
  label = 'Buscar',
  placeholder = 'Buscar...',
  defaultValue = '',
  debounceMs = 300,
  onChange,
  'aria-label': ariaLabel,
}: SearchInputProps) {
  const [internal, setInternal] = useState(defaultValue);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onChange(internal);
    }, debounceMs);

    return () => window.clearTimeout(timer);
  }, [internal, debounceMs, onChange]);

  return (
    <SearchFieldComponent
      aria-label={ariaLabel ?? label}
      className="w-full max-w-sm"
      name="search"
      variant="secondary"
    >
      <SearchFieldComponent.Group>
        <SearchFieldComponent.SearchIcon />
        <SearchFieldComponent.Input
          onChange={(event) => setInternal(event.target.value)}
          placeholder={placeholder}
          value={internal}
        />
        <SearchFieldComponent.ClearButton onPress={() => setInternal('')} />
      </SearchFieldComponent.Group>
    </SearchFieldComponent>
  );
}
