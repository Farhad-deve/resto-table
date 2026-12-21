import { IconPlus } from "@tabler/icons-react";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button } from "@mantine/core";

import { CreateRestaurantForm } from "./CreateRestaurantForm";
import { useDisclosure } from "@mantine/hooks";
import { useCreateRestaurant } from "@/05-entities/restaurant";
import { getErrorMessage } from "@/06-shared/utils";

export const CreateRestaurantButton = () => {
  const {
    mutate: createRestaurant,
    isPending: isCreatePending,
    isError: isCreateError,
    error: createError,
    reset: resetCreate
  } = useCreateRestaurant();
  const [
    changeModalOpened,
    { open: openChangeModal, close: closeChangeModal },
  ] = useDisclosure();

  function handleClose() {
    closeChangeModal();
    resetCreate();
  };

  return (
    <>
      <Button onClick={openChangeModal} leftSection={<IconPlus size={18} />}>
        Новый ресторан
      </Button>

      <ChangeModal
        opened={changeModalOpened}
        closeModal={closeChangeModal}
        title="Новый ресторан"
        isChangeLoading={isCreatePending}
        content={
          <CreateRestaurantForm
            onFormSubmit={(data) => {
              createRestaurant(data, {
                onSuccess: () => {
                  closeChangeModal();
                },
              });
            }}
            errorMessage={isCreateError ? getErrorMessage(createError) : ""}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                submitLabel="Создать ресторан"
                isSubmitPending={isCreatePending}
                onClose={handleClose}
              />
            }
          />
        }
      />
    </>
  );
};
