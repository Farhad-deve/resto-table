import { IconTrash } from "@tabler/icons-react";
import { useDeleteOrder, type Order } from "@/05-entities/orders";
import { ConfirmModal } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { toast } from "react-toastify";

interface DeleteOrderButtonProps {
  order: Order;
  afterDelete: () => void;
}

export const DeleteOrderButton = ({ order, afterDelete }: DeleteOrderButtonProps) => {
  const [
    confirmModalOpened,
    { open: openConfirmModal, close: closeConfirmModal },
  ] = useDisclosure();
  const { mutate: deleteOrder, isPending: isDeletePending } = useDeleteOrder();

  return (
    <>
      <Button onClick={openConfirmModal} loading={isDeletePending} variant="outline" color="red" leftSection={<IconTrash size={16} />}>
        Удалить заказ
      </Button>

      <ConfirmModal
        title={`Удалить заказ #${order.id}?`}
        description="Заказ удалится вместе с блюдами, стол освободится. Это действие нельзя отменить."
        opened={confirmModalOpened}
        closeModal={closeConfirmModal}
        confirmButtonLabel="Удалить"
        isConfirmLoading={isDeletePending}
        onConfirm={() => {
          deleteOrder(order.id, {
            onSuccess: () => {
              toast.success("Заказ удалён");
              afterDelete()
            }
          });
        }}
      />
    </>
  );
};
