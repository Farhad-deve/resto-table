import { IconTrash } from "@tabler/icons-react";
import { useDeleteStaff, type Staff } from "@/05-entities/staff";
import { ConfirmModal } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { toast } from "react-toastify";

interface DeleteStaffButtonProps {
  staff: Staff;
  afterDelete: () => void;
}

export const DeleteStaffButton = ({
  afterDelete,
  staff,
}: DeleteStaffButtonProps) => {
  const [confirmOpened, { open: openConfirm, close: closeConfirm }] = useDisclosure();
  const { mutate: deleteStaff, isPending: isDeletePending } = useDeleteStaff();

  function handleClose() {
    closeConfirm();
    afterDelete();
  };

  return (
    <>
      <Button
        onClick={openConfirm}
        size="xs"
        leftSection={<IconTrash size={16} />}
        color="red"
        variant="outline"
        loading={isDeletePending}
      >
        Удалить сотрудника
      </Button>

      <ConfirmModal
        title={`Удалить ${staff.first_name} ${staff.last_name}?`}
        closeModal={handleClose}
        opened={confirmOpened}
        confirmButtonLabel="Удалить"
        description="Аккаунт будет удалён полностью. Чтобы сохранить историю, лучше просто отключите сотрудника."
        isConfirmLoading={isDeletePending}
        onConfirm={() => {
          deleteStaff(staff.id, {
            onSuccess: () => {
              handleClose();
              toast.success("Сотрудник удалён");
            }
          });
        }}
      />
    </>
  );
};
