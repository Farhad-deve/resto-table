import { useCreateOrder } from "@/05-entities/orders";
import type { Table } from "@/05-entities/tables";
import { Button, Text } from "@mantine/core";
import { IconPlayerPlay } from "@tabler/icons-react";
import { useNavigate } from "react-router";

interface CreateOrderButtonProps {
  table: Table
}

export const CreateOrderButton = ({ table }: CreateOrderButtonProps) => {
  const { mutate: createOrder, isPending: isCreatePending } = useCreateOrder(table.restaurant);
  const navigate = useNavigate();

  return (
    <Button
      size="lg"
      leftSection={<IconPlayerPlay size={20} />}
      color="teal.8"
      loading={isCreatePending}
      onClick={() => {
        createOrder({ table: table.id }, {
          onSuccess: (createdOrder) => {
            navigate(`/waiter/tables/${createdOrder.id}`)
          }
        })
      }}
    >
      <Text size="sm" fw={600}>
        Открыть и перейти к заказу
      </Text>
    </Button>
  );
};
