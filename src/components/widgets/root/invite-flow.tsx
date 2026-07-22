'use client';

import { useRef, useState } from 'react';

import { Button, Modal, toast, useOverlayState } from '@heroui/react';

import { CopyButton } from '@/components/composites';
import { useCreateInviteMutation } from '@/store/services';
import { getErrorMessage } from '@/utils';

type InviteFlowProps = {
  triggerLabel?: string;
};

export function InviteFlow({ triggerLabel = 'Convidar Partner' }: InviteFlowProps) {
  const [createdCode, setCreatedCode] = useState<string | null>(null);
  const [createInvite, { isLoading }] = useCreateInviteMutation();
  const submittingRef = useRef(false);

  const state = useOverlayState({
    onOpenChange: (open) => {
      if (!open) setCreatedCode(null);
    },
  });

  const handleCreate = async () => {
    if (submittingRef.current || isLoading) return;
    submittingRef.current = true;

    try {
      const result = await createInvite().unwrap();
      setCreatedCode(result.code);
      toast.success('Convite gerado com sucesso');
    } catch (error) {
      toast.danger(getErrorMessage(error, 'Não foi possível gerar o convite'));
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <Modal state={state}>
      <Modal.Trigger>
        <Button size="sm">{triggerLabel}</Button>
      </Modal.Trigger>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog>
            <Modal.Header>
              <Modal.Heading>Convidar Partner</Modal.Heading>
            </Modal.Header>
            <Modal.Body className="flex flex-col gap-4">
              <p className="text-default-600 text-sm">
                Gere um código de convite. A validação definitiva ocorre no cadastro via API.
              </p>
              {createdCode ? (
                <div className="border-divider flex flex-col gap-3 rounded-xl border p-4">
                  <span className="text-default-500 text-xs font-medium tracking-wide uppercase">
                    Código gerado
                  </span>
                  <code className="text-foreground text-lg font-semibold tracking-wider">
                    {createdCode}
                  </code>
                  <CopyButton value={createdCode} />
                </div>
              ) : (
                <Button
                  isDisabled={isLoading}
                  isPending={isLoading}
                  onPress={() => void handleCreate()}
                >
                  Gerar código
                </Button>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button onPress={state.close} variant="secondary">
                Fechar
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
