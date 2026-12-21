import { IconPlus } from "@tabler/icons-react";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { CreateIngredientForm } from "./CreateIngredientForm";
import { useCreateIngredient } from "@/05-entities/ingredients";
import { useMyRestaurantId } from "@/05-entities/user";
import { getErrorMessage } from "@/06-shared/utils";
import { toast } from "react-toastify";

export const CreateIngredientButton = () => {
  const restId = useMyRestaurantId();
  const {
    mutate: createIngredient,
    isPending: isCreatePending,
    isError: isCreateError,
    error: createError,
    reset: resetCreate,
  } = useCreateIngredient(restId);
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
      <Button
        onClick={openChangeModal}
        color="teal.8"
        leftSection={<IconPlus size={16} />}
        loading={isCreatePending}
      >
        Ингредиент
      </Button>

      <ChangeModal
        title="Новый ингредиент"
        opened={changeModalOpened}
        closeModal={handleClose}
        content={
          <CreateIngredientForm
            errorMessage={isCreateError ? getErrorMessage(createError) : ""}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                submitLabel="Добавить"
                onClose={handleClose}
                isSubmitPending={isCreatePending}
              />
            }
            onFormSubmit={(data) => {
              createIngredient(data, {
                onSuccess: () => {
                  handleClose();
                  toast.success("Ингредиент добавлен");
                },
              });
            }}
          />
        }
        isChangeLoading={isCreatePending}
      />
    </>
  );
};
