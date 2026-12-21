import { IconPlus } from "@tabler/icons-react";
import { useCreateStaff } from "@/05-entities/staff";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { CreateStaffForm } from "./CreateStaffForm";
import { getErrorMessage } from "@/06-shared/utils";
import { useMyRestaurantId } from "@/05-entities/user";
import { toast } from "react-toastify";

export const CreateStaffButton = () => {
  const [
    changeModalOpened,
    { open: openChangeModal, close: closeChangeModal },
  ] = useDisclosure();
  const restId = useMyRestaurantId();
  const {
    mutate: createStaff,
    isPending: isCreatePending,
    isError: isCreateError,
    error: createError,
    reset: resetCreate,
  } = useCreateStaff(restId);

  function handleClose() {
    closeChangeModal();
    resetCreate();
  };

  return (
    <>
      <Button
        color="teal.7"
        onClick={openChangeModal}
        leftSection={<IconPlus size={18} />}
      >
        Сотрудник
      </Button>

      <ChangeModal
        opened={changeModalOpened}
        closeModal={closeChangeModal}
        title="Новый сотрудник"
        content={
          <CreateStaffForm
            errorMessage={isCreateError ? getErrorMessage(createError) : ""}
            onFormSubmit={(data) => {
              createStaff(data, {
                onSuccess: () => {
                  handleClose();
                  toast.success("Сотрудник добавлен");
                },
              });
            }}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                submitLabel="Создать"
                isSubmitPending={isCreatePending}
                onClose={handleClose}
              />
            }
          />
        }
        isChangeLoading={isCreatePending}
      />
    </>
  );
};

