import { IconPencil } from "@tabler/icons-react";
import { useUpdateStaff, type Staff } from "@/05-entities/staff";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { UpdateStaffForm } from "./UpdateStaffForm";
import { getErrorMessage } from "@/06-shared/utils";
import { staffToFormValues } from "./utils/staffToFormValues";
import { toast } from "react-toastify";

interface UpdateStaffButtonProps {
  oldData: Staff;
}

export const UpdateStaffButton = ({ oldData }: UpdateStaffButtonProps) => {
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
        size="xs"
        leftSection={<IconPencil size={16} />}
        variant="outline"
        color="gray"
        c="gray.7"
        loading={isUpdatePending}
      >
        Редактировать
      </Button>

      <ChangeModal
        title="Редактировать сотрудника"
        closeModal={closeChangeModal}
        opened={changeModalOpened}
        content={
          <UpdateStaffForm
            errorMessage={isUpdateError ? getErrorMessage(updateError) : ""}
            defaultData={staffToFormValues(oldData)}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                submitLabel="Сохранить"
                isSubmitPending={isUpdatePending}
                onClose={handleClose}
              />
            }
            onFormSubmit={(data) => {
              updateStaff({ id: oldData.id, data: data }, {
                onSuccess: () => {
                  handleClose();
                  toast.success("Изменения сохранены")
                }
              })
            }}
          />
        }
        isChangeLoading={isUpdatePending}
      />
    </>
  );
};
