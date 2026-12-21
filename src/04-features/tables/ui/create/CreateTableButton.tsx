import { IconPlus } from "@tabler/icons-react";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { CreateTableForm } from "./CreateTableForm";
import { useCreateTable } from "@/05-entities/tables";
import { useMyRestaurantId } from "@/05-entities/user";
import { getErrorMessage } from "@/06-shared/utils";
import { toast } from "react-toastify";

export const CreateTableButton = () => {
  const [
    createModalOpened,
    { open: openCreateModal, close: closeCreateModal },
  ] = useDisclosure();
  const restId = useMyRestaurantId();
  const {
    mutate: createTable,
    isPending: isCreatePending,
    isError: isCreateError,
    error: createError,
    reset: resetCreate,
  } = useCreateTable(restId);

  function handleClose() {
    closeCreateModal();
    resetCreate();
  };

  return (
    <>
      <Button
        onClick={openCreateModal}
        leftSection={<IconPlus size={16} />}
        color="teal.8"
      >
        Добавить стол
      </Button>

      <ChangeModal
        title="Новый стол"
        opened={createModalOpened}
        closeModal={handleClose}
        content={
          <CreateTableForm
            errorMessage={isCreateError ? getErrorMessage(createError) : ""}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                submitLabel="Добавить"
                isSubmitPending={isCreatePending}
                onClose={handleClose}
              />
            }
            onFormSubmit={(data) => {
              createTable(data, {
                onSuccess: () => {
                  handleClose()
                  toast.success("Стол добавлен");
                }
              })
            }}
          />
        }
        isChangeLoading={isCreatePending}
      />
    </>
  );
};
