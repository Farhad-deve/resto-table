import { IconTrash } from "@tabler/icons-react";
import { useDeleteMenuCategory, type MenuCategory } from "@/05-entities/menu";
import { ConfirmModal } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { toast } from "react-toastify";

interface DeleteMenuCategoryButtonProps {
  menuCategory: MenuCategory;
  afterDelete: () => void;
}

export const DeleteMenuCategoryButton = ({
  menuCategory,
  afterDelete
}: DeleteMenuCategoryButtonProps) => {
  const [
    confirmModalOpened,
    { open: openConfirmModal, close: closeConfirmModal },
  ] = useDisclosure();
  const { mutate: deleteMenuCategory, isPending: isDeletePending } = useDeleteMenuCategory();

  function handleClose() {
    closeConfirmModal();
    afterDelete();
  };

  return (
    <>
      <Button
        variant="outline"
        bg="white"
        fw={600}
        loading={isDeletePending}
        color="red"
        onClick={openConfirmModal}
        leftSection={<IconTrash size={14} />}
        size="xs"
      >
        Удалить
      </Button>

      <ConfirmModal
        opened={confirmModalOpened}
        closeModal={closeConfirmModal}
        title={`Удалить категорию «${menuCategory.name}»?`}
        description={`
          ${
            menuCategory.dishes.length > 0
              ? `Вместе с ней удалятся блюда: ${menuCategory.dishes.length}.`
              : "Категория пуста."
          }
        `}
        confirmButtonLabel="Удалить"
        isConfirmLoading={isDeletePending}
        onConfirm={() => {
          deleteMenuCategory(menuCategory.id, {
            onSuccess: () => {
              handleClose();
              toast.success("Категория удалена");
            }
          })
        }}
      />
    </>
  );
};
