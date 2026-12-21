import { IconX } from "@tabler/icons-react";
import {
  ActionIcon,
  Group,
  Modal,
  ScrollArea,
  Stack,
  Text,
} from "@mantine/core";

import type { ReactNode } from "react";

interface ChangeModalProps {
  title: string;
  description?: string;
  content: ReactNode;
  opened: boolean;
  isChangeLoading?: boolean;
  modalSize?: "xs" | "sm" | "md" | "lg" | "xl";
  closeModal: () => void;
}

export const ChangeModal = ({
  title,
  description,
  content,
  opened,
  isChangeLoading,
  closeModal,
  modalSize
}: ChangeModalProps) => {
  return (
    <Modal
      padding={0}
      centered
      opened={opened}
      withCloseButton={false}
      onClose={closeModal}
      overlayProps={{
        backgroundOpacity: 0.35,
      }}
      size={modalSize}
      closeOnClickOutside={isChangeLoading ? false : true}
      closeOnEscape={isChangeLoading ? false : true}
      scrollAreaComponent={ScrollArea.Autosize}
    >
      <Stack>
        <Group wrap="nowrap" justify="space-between" pt={16} px={24}>
          <Stack gap={0}>
            <Text fw={600} size="lg">
              {title}
            </Text>
            <Text size="xs" c="gray">
              {description}
            </Text>
          </Stack>
          <ActionIcon
            variant="transparent"
            color="gray.5"
            onClick={closeModal}
            disabled={isChangeLoading}
          >
            <IconX size={20} />
          </ActionIcon>
        </Group>

        <Stack>{content}</Stack>
      </Stack>
    </Modal>
  );
};
