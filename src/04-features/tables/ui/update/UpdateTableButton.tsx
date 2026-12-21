import { IconPencil } from "@tabler/icons-react";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { useUpdateTable, type Table } from "@/05-entities/tables";
import { UpdateTableForm } from "./UpdateTableForm";
import { tableToFormValues } from "./utils/tableToFormValues";
import { getErrorMessage } from "@/06-shared/utils";
import { toast } from "react-toastify";

interface UpdateTableButtonProps {
  oldData: Table;
}

export const UpdateTableButton = ({ oldData }: UpdateTableButtonProps) => {
  const [
    updateModalOpened,
    { open: openUpdateModal, close: closeUpdateModal },
  ] = useDisclosure();
  const {
    mutate: updateTable,
    isPending: isUpdatePending,
    isError: isUpdateError,
    error: updateError,
    reset: resetUpdate,
  } = useUpdateTable(oldData.id);

  function handleClose() {
    resetUpdate();
    closeUpdateModal();
  };

  return (
    <>
      <Button
        size="sm"
        leftSection={<IconPencil size={16} />}
        variant="outline"
        color="gray"
        c="gray.7"
        flex={1}
        onClick={openUpdateModal}
      >
        Изменить
      </Button>

      <ChangeModal
        opened={updateModalOpened}
        closeModal={handleClose}
        title={`Стол ${oldData.number}`}
        content={
          <UpdateTableForm
            defaultData={tableToFormValues(oldData)}
            errorMessage={isUpdateError ? getErrorMessage(updateError) : ""}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                submitLabel="Сохранить"
                isSubmitPending={isUpdatePending}
                onClose={handleClose}
              />
            }
            onFormSubmit={(data) => {
              updateTable(data, {
                onSuccess: () => {
                  handleClose();
                  toast.success("Стол обновлён");
                },
              });
            }}
          />
        }
        isChangeLoading={isUpdatePending}
      />
    </>
  );
};
