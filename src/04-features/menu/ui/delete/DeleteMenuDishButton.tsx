import { IconTrash } from "@tabler/icons-react";
import { useDeleteMenuDish, type MenuDish } from "@/05-entities/menu";
import { ConfirmModal } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { toast } from "react-toastify";

interface DeleteMenuDishButtonProps {
  menuDish: MenuDish;
}

export const DeleteMenuDishButton = ({
  menuDish,
}: DeleteMenuDishButtonProps) => {
  const [
    confirmModalOpened,
    { open: openConfirmModal, close: closeConfirmModal },
  ] = useDisclosure();
  const { mutate: deleteMenuDish, isPending: isDeletePending } =
    useDeleteMenuDish();

  return (
    <>
      <Button
        flex={1}
        bdrs={0}
        variant="outline"
        bd={0}
        color="red"
        leftSection={<IconTrash size={14} />}
        loading={isDeletePending}
        className="border-l! border-l-gray-200!"
        onClick={openConfirmModal}
      >
        Удалить
      </Button>

      <ConfirmModal
        title={`Удалить «${menuDish.name}»?`}
        description="В старых заказах название и цена сохранятся."
        confirmButtonLabel="Удалить"
        opened={confirmModalOpened}
        closeModal={closeConfirmModal}
        isConfirmLoading={isDeletePending}
        onConfirm={() => {
          deleteMenuDish(menuDish.id, {
            onSuccess: () => {
              closeConfirmModal();
              toast.success("Блюдо удалено");
            },
          });
        }}
      />
    </>
  );
};
