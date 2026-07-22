'use client';

import { useState } from 'react';

import { Button, toast } from '@heroui/react';

type CopyButtonProps = {
  value: string;
  label?: string;
  copiedLabel?: string;
  successMessage?: string;
  className?: string;
};

export function CopyButton({
  value,
  label = 'Copiar',
  copiedLabel = 'Copiado',
  successMessage = 'Código copiado',
  className = '',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(successMessage);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.danger('Não foi possível copiar o código');
    }
  };

  return (
    <Button className={className} onPress={() => void handleCopy()} size="sm" variant="secondary">
      {copied ? copiedLabel : label}
    </Button>
  );
}
