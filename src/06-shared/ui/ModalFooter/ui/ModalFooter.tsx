import { Group } from "@mantine/core";
import { SubmitButton } from "../../Buttons/SubmitButton";
import { CancelButton } from "../../Buttons/CancelButton";

interface ModalFooterProps {
  onClose: () => void;
  submitLabel: string;
  cancelLabel: string;
  isSubmitPending: boolean;
  isSubmitDisabled?: boolean;
  isSubmitRedButton?: boolean;
}

export const ModalFooter = ({
  cancelLabel,
  isSubmitPending,
  onClose,
  submitLabel,
  isSubmitDisabled,
  isSubmitRedButton,
}: ModalFooterProps) => {
  return (
    <Group
      bg="#f8f9fa"
      gap={12}
      py={16}
      px={24}
      className="border-t border-[#e9ecef]"
    >
      <Group justify="flex-end" w="100%">
        <CancelButton
          children={cancelLabel}
          onCancel={onClose}
          cancelDisabled={isSubmitPending}
        />
        <SubmitButton
          children={submitLabel}
          isSubmitLoading={isSubmitPending}
          isDisabled={isSubmitDisabled}
          isRedButton={isSubmitRedButton}
        />
      </Group>
    </Group>
  );
};
