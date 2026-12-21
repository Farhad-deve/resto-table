import { IconTrash } from "@tabler/icons-react";
import { useDeleteTable, type Table } from "@/05-entities/tables"
import { ConfirmModal } from "@/06-shared/ui"
import { Button } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks";

import { toast } from "react-toastify";

interface DeleteTableButtonProps {
  table: Table;
  afterDelete: () => void;
  isDisabled: boolean;
}

export const DeleteTableButton = ({ table, afterDelete, isDisabled }: DeleteTableButtonProps) => {
  const [confirmModalOpened, { open: openConfirmModal, close: closeConfirmModal }] = useDisclosure();
  const { mutate: deleteTable, isPending: isDeletePending } = useDeleteTable();

  return (
    <>
      <Button disabled={isDisabled} color="red" size="compact-lg" variant="outline" onClick={openConfirmModal}>
        <IconTrash size={18} />
      </Button>

      <ConfirmModal
        opened={confirmModalOpened}
        closeModal={closeConfirmModal}
        title={`Удалить стол ${table.number}?`}
        description="Брони на этот стол будут удалены. История заказов сохранится."
        confirmButtonLabel="Удалить"
        isConfirmLoading={isDeletePending}
        onConfirm={() => {
          deleteTable(table.id, {
            onSuccess: () => {
              closeConfirmModal();
              afterDelete();
              toast.success(`Стол ${table.number} удалён.`);
            }
          })
        }}
      />
    </>
  )
}
