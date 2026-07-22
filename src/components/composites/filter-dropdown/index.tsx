'use client';

import { ChevronDown } from '@gravity-ui/icons';

import { Button, Dropdown, Label } from '@heroui/react';

export type FilterOption = {
  label: string;
  value: string;
};

type FilterDropdownProps = {
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
  className?: string;
};

export function FilterDropdown({
  label,
  value,
  options,
  onChange,
  className = '',
}: FilterDropdownProps) {
  const selected = options.find((option) => option.value === value)?.label ?? label;

  return (
    <Dropdown>
      <Button aria-label={label} className={className} size="sm" variant="secondary">
        {selected}
        <ChevronDown className="size-4" />
      </Button>
      <Dropdown.Popover placement="bottom start">
        <Dropdown.Menu
          onAction={(key) => {
            onChange(String(key));
          }}
          selectedKeys={new Set([value])}
          selectionMode="single"
        >
          {options.map((option) => (
            <Dropdown.Item id={option.value} key={option.value} textValue={option.label}>
              <Label>{option.label}</Label>
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
