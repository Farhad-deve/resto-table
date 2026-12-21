import { IconPencil } from "@tabler/icons-react";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { UpdateIngredientForm } from "./UpdateIngredientForm";
import { getErrorMessage } from "@/06-shared/utils";
import {
  useUpdateIngredient,
  type Ingredient,
} from "@/05-entities/ingredients";
import { toast } from "react-toastify";
import { ingredientToFormValues } from "./utils/ingredientToFormValues";

interface UpdateIngredientButtonProps {
  oldData: Ingredient;
}

export const UpdateIngredientButton = ({
  oldData,
}: UpdateIngredientButtonProps) => {
  const [
    updateModalOpened,
    { open: openUpdateModal, close: closeUpdateModal },
  ] = useDisclosure();
  const {
    mutate: updateIngredient,
    isPending: isUpdatePending,
    isError: isUpdateError,
    error: updateError,
    reset: resetUpdate,
  } = useUpdateIngredient();

  function handleClose() {
    closeUpdateModal();
    resetUpdate();
  };

  return (
    <>
      <Button
        size="xs"
        leftSection={<IconPencil size={16} />}
        variant="outline"
        color="gray"
        c="gray.7"
        flex={1}
        onClick={openUpdateModal}
        loading={isUpdatePending}
      >
        Изменить
      </Button>

      <ChangeModal
        opened={updateModalOpened}
        closeModal={handleClose}
        title="Ингредиент"
        content={
          <UpdateIngredientForm
            defaultData={ingredientToFormValues(oldData)}
            errorMessage={isUpdateError ? getErrorMessage(updateError) : ""}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                submitLabel="Сохранить"
                onClose={handleClose}
                isSubmitPending={isUpdatePending}
              />
            }
            onFormSubmit={(data) => {
              updateIngredient(
                {
                  id: oldData.id,
                  data: {
                    name: data.name,
                    unit: data.unit,
                    min_stock: data.min_stock || "0",
                  },
                },
                {
                  onSuccess: () => {
                    handleClose();
                    toast.success("Ингредиент обновлён");
                  },
                },
              );
            }}
          />
        }
        isChangeLoading={isUpdatePending}
      />
    </>
  );
};
