import { useAllIngredients } from "@/05-entities/ingredients";
import {
  useMenuDish,
  useMenuDishRecipeItems,
  useUpdateMenuDish,
  type MenuDish,
} from "@/05-entities/menu";
import { useMyRestaurantId } from "@/05-entities/user";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button, Center, Loader } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconPencil } from "@tabler/icons-react";
import { UpdateMenuDishForm } from "./UpdateMenuDishForm";
import { getErrorMessage } from "@/06-shared/utils";
import { toast } from "react-toastify";

interface UpdateMenuDishButtonProps {
  dish: MenuDish;
}

export const UpdateMenuDishButton = ({ dish }: UpdateMenuDishButtonProps) => {
  const [
    updateModalOpened,
    { open: openUpdateModal, close: closeUpdateModal },
  ] = useDisclosure();
  const restId = useMyRestaurantId();
  const { data: menuDish, isPending: isMenuDishPending } = useMenuDish(
    dish.id,
    updateModalOpened,
  );
  const { data: menuDishRecipeItems, isPending: isMenuDishRecipeItemsPending } = useMenuDishRecipeItems(dish.id, updateModalOpened);
  const { data: allIngredients, isPending: isAllIngredientsPending } = useAllIngredients(restId);
  const {
    mutate: updateMenuDish,
    isPending: isUpdatePending,
    isError: isUpdateError,
    error: updateError,
    reset: resetUpdate,
  } = useUpdateMenuDish();

  const isAnyRequestPending =
    isMenuDishPending ||
    isMenuDishRecipeItemsPending ||
    isAllIngredientsPending;

  function handleClose() {
    closeUpdateModal();
    resetUpdate();
  };

  return (
    <>
      <Button
        flex={1}
        bdrs={0}
        variant="outline"
        bd={0}
        color="gray.7"
        leftSection={<IconPencil size={14} />}
        loading={isUpdatePending}
        onClick={openUpdateModal}
      >
        Изменить
      </Button>

      <ChangeModal
        title="Редактировать блюдо"
        opened={updateModalOpened}
        closeModal={handleClose}
        content={
          isAnyRequestPending ? (
            <Center h={200}>
              <Loader />
            </Center>
          ) : menuDish && menuDishRecipeItems && allIngredients ? (
            <UpdateMenuDishForm
              errorMessage={isUpdateError ? getErrorMessage(updateError) : ""}
              isAllIngredientsPending={isAllIngredientsPending}
              menuDish={menuDish}
              menuRecipeItems={menuDishRecipeItems}
              allIngredients={allIngredients}
              children={
                <ModalFooter
                  cancelLabel="Отмена"
                  submitLabel="Сохранить"
                  isSubmitPending={isUpdatePending}
                  onClose={handleClose}
                />
              }
              onFormSubmit={(data) => {
                const description = data.description?.trim()
                updateMenuDish(
                  { dishId: dish.id, data: {...data, description: description ? description : null} },
                  {
                    onSuccess: () => {
                      handleClose();
                      toast.success("Блюдо обновлено");
                    },
                  },
                );
              }}
            />
          ) : null
        }
        modalSize="lg"
        isChangeLoading={isUpdatePending}
      />
    </>
  );
};
