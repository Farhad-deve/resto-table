import { useSetOrderStatus, type Order } from "@/05-entities/orders";
import { Button } from "@mantine/core";
import { Receipt, RefreshCcw } from "lucide-react";
import { toast } from "react-toastify";

interface ToggleOrderStatusButtonProps {
  order: Order;
  afterToggle: () => void;
}

export const ToggleOrderStatusButton = ({
  order, afterToggle
}: ToggleOrderStatusButtonProps) => {
  const { mutate: toggleOrder, isPending: isTogglePending } =
    useSetOrderStatus();

  return (
    <>
      {order.status === "open" ? (
        <Button
          loading={isTogglePending}
          leftSection={<Receipt size={16} />}
          onClick={() => {
            toggleOrder({ id: order.id, data: "closed" }, {
              onSuccess: () => {
                toast.success(`Заказ #${order.id} закрыт`);
                afterToggle();
              }
            })
          }}
        >
          Закрыть заказ
        </Button>
      ) : (
        <Button
          variant="outline"
          loading={isTogglePending}
          c="gray.7"
          color="gray"
          leftSection={<RefreshCcw size={16} />}
          onClick={() => {
            toggleOrder({ id: order.id, data: "open" }, {
              onSuccess: () => {
                toast.success(`Заказ #${order.id} открыт снова`);
                afterToggle();
              }
            })
          }}
        >
          Открыть снова
        </Button>
      )}
    </>
  );
};
