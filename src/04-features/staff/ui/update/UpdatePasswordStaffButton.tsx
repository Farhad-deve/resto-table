import { IconKey } from "@tabler/icons-react";
import { useUpdateStaff, type Staff } from "@/05-entities/staff";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { UpdatePasswordStaffForm } from "./UpdatePasswordStaffForm";
import { getErrorMessage } from "@/06-shared/utils";
import { toast } from "react-toastify";

interface UpdatePasswordStaffButtonProps {
  staff: Staff;
}

export const UpdatePasswordStaffButton = ({
  staff,
}: UpdatePasswordStaffButtonProps) => {
  const [
    changeModalOpened,
    { open: openChangeModal, close: closeChangeModal },
  ] = useDisclosure();
  const {
    mutate: updateStaff,
    isPending: isUpdatePending,
    isError: isUpdateError,
    error: updateError,
    reset: resetUpdate,
  } = useUpdateStaff();

  function handleClose() {
    closeChangeModal();
    resetUpdate();
  };

  return (
    <>
      <Button
        onClick={openChangeModal}
        loading={isUpdatePending}
        size="xs"
        leftSection={<IconKey size={16} />}
        color="gray"
        variant="outline"
        c="gray.7"
      >
        Изменить пароль
      </Button>

      <ChangeModal
        title="Новый пароль"
        description={`${staff.first_name} ${staff.last_name}`}
        closeModal={handleClose}
        isChangeLoading={isUpdatePending}
        opened={changeModalOpened}
        content={
          <UpdatePasswordStaffForm
            errorMessage={isUpdateError ? getErrorMessage(updateError) : ""}
            onFormSubmit={(data) => {
              updateStaff(
                { id: staff.id, data },
                {
                  onSuccess: () => {
                    handleClose();
                    toast.success("Пароль обновлён");
                  },
                },
              );
            }}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                submitLabel="Сохранить"
                isSubmitPending={isUpdatePending}
                onClose={handleClose}
              />
            }
          />
        }
      />
    </>
  );
};
