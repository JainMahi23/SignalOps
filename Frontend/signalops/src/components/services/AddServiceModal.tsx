import { useCallback, useState } from 'react';
import { Modal } from '@/src/components/ui/Modal';
import { ServiceForm } from '@/src/components/services/ServiceForm';
import type { Service } from '@/src/types/service';

interface AddServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegistered?: (service: Service) => void;
}

export function AddServiceModal({
  isOpen,
  onClose,
  onRegistered,
}: AddServiceModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = useCallback(() => {
    if (isSubmitting) return;
    onClose();
  }, [isSubmitting, onClose]);

  const handleSuccess = useCallback(
    (created: Service) => {
      setIsSubmitting(false);
      onRegistered?.(created);
      onClose();
    },
    [onClose, onRegistered]
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      preventClose={isSubmitting}
      title="Register Service"
      description="Add a service endpoint to the SIGNALOPS catalog. Newly registered services start with Unknown status until health probes connect."
      maxWidthClass="max-w-xl"
    >
      <ServiceForm
        onSuccess={handleSuccess}
        onCancel={handleClose}
        onSubmittingChange={setIsSubmitting}
      />
    </Modal>
  );
}
