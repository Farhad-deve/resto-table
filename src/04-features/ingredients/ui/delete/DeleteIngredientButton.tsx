import { IconTrash } from "@tabler/icons-react";
import {
  useDeleteIngredient,
  type Ingredient,
} from "@/05-entities/ingredients";
import { ConfirmModal } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { toast } from "react-toastify";

interface DeleteIngredientButtonProps {
  ingredient: Ingredient;
  afterDelete: () => void;
}

export const DeleteIngredientButton = ({
  ingredient,
  afterDelete,
}: DeleteIngredientButtonProps) => {
  const [confirmOpened, { open: openConfirm, close: closeConfirm }] =
    useDisclosure();
  const { mutate: deleteIngredient, isPending: isDeletePending } =
    useDeleteIngredient();

  return (
    <>
      <Button
        variant="outline"
        color="red"
        size="xs"
        leftSection={<IconTrash size={16} />}
        onClick={openConfirm}
        loading={isDeletePending}
        flex={1}
      >
        Удалить
      </Button>

      <ConfirmModal
        title={`Удалить «${ingredient.name}»?`}
        closeModal={closeConfirm}
        description="В рецептах блюд эта позиция станет пустой."
        opened={confirmOpened}
        confirmButtonLabel="Удалить"
        isConfirmLoading={isDeletePending}
        onConfirm={() => {
          deleteIngredient(ingredient.id, {
            onSuccess: () => {
              closeConfirm();
              afterDelete();
              toast.success("Ингредиент удалён");
            },
          });
        }}
      />
    </>
  );
};
