import { useCreateMenuDish } from "@/05-entities/menu";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconPlus } from "@tabler/icons-react";
import { CreateMenuDishForm } from "./CreateMenuDishForm";
import { useMyRestaurantId } from "@/05-entities/user";
import { useAllIngredients } from "@/05-entities/ingredients";
import { getErrorMessage } from "@/06-shared/utils";
import { toast } from "react-toastify";

interface CreateMenuDishButtonProps {
  categoryId: number;
}

export const CreateMenuDishButton = ({
  categoryId,
}: CreateMenuDishButtonProps) => {
  const [
    createModalOpened,
    { open: openCreateModal, close: closeCreateModal },
  ] = useDisclosure();
  const restId = useMyRestaurantId();
  const {
    mutate: createMenuDish,
    isPending: isCreatePending,
    isError: isCreateError,
    error: createError,
    reset: resetCreate,
  } = useCreateMenuDish(categoryId);
  const { data: allIngredients, isPending: isAllIngredientsPending } = useAllIngredients(restId);

  function handleClose() {
    closeCreateModal();
    resetCreate();
  };

  return (
    <>
      <Button
        onClick={openCreateModal}
        color="teal.8"
        leftSection={<IconPlus size={16} />}
        loading={isCreatePending}
      >
        Добавить блюдо
      </Button>

      <ChangeModal
        closeModal={handleClose}
        opened={createModalOpened}
        title="Новое блюдо"
        modalSize="lg"
        content={allIngredients && (
            <CreateMenuDishForm
              allIngredients={allIngredients}
              isAllIngredientsPending={isAllIngredientsPending}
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
                const description = data.description?.trim();
                createMenuDish(
                  { ...data, description: description ? description : null },
                  {
                    onSuccess: () => {
                      handleClose();
                      toast.success(`Блюдо «${data.name}» добавлено`);
                    },
                  },
                );
              }}
            />
          )
        }
        isChangeLoading={isCreatePending}
      />
    </>
  );
};