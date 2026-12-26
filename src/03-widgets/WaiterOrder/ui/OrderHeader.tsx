import { useOrder } from "@/05-entities/orders";
import { formatPrice, formatToElapsedTime } from "@/06-shared/utils";
import { ActionIcon, Group, Skeleton, Stack, Text } from "@mantine/core";
import { IconArrowLeft, IconArrowsExchange } from "@tabler/icons-react";
import { useNavigate } from "react-router";

interface OrderHeaderProps {
  orderId: number;
}

export const OrderHeader = ({ orderId }: OrderHeaderProps) => {
  const { data: order, isPending: isOrderPending } = useOrder(orderId);
  const navigate = useNavigate();

  return (
    <Group
      align="center"
      justify="space-between"
      h="100%"
      w="100%"
      px="sm"
      wrap="nowrap"
    >
      <Group wrap="nowrap" gap="sm">
        <ActionIcon
          onClick={() => navigate("/waiter/tables")}
          aria-label="На главную"
          color="#dee2e6"
          variant="transparent"
          c="dark"
          size="xl"
          className="hover:bg-gray-100!"
        >
          <IconArrowLeft size={20} />
        </ActionIcon>

        {isOrderPending ? (
          <Skeleton w={200} h={40} />
        ) : (
          <Stack gap={0}>
            <Text size="lg" fw={600}>
              Стол {order?.table_number}
            </Text>
            <Text c="gray" size="xs" fw={500}>
              Заказ #{order?.id} ·{" "}
              {order && formatToElapsedTime(order?.created_at)} ·{" "}
              {order?.order_items.length} поз.
            </Text>
          </Stack>
        )}
      </Group>

      <Group wrap="nowrap" gap="sm">
        <ActionIcon
          //   onClick={() => navigate(-1)}
          aria-label="На главную"
          color="#dee2e6"
          variant="transparent"
          c="dark"
          size="xl"
          className="hover:bg-gray-100!"
        >
          <IconArrowsExchange size={20} />
        </ActionIcon>

        {isOrderPending ? (
          <Skeleton w={100} h={40} />
        ) : (
          <Text fw={600}>
            {formatPrice(Number(order?.total_order_price))} сум
          </Text>
        )}
      </Group>
    </Group>
  );
};
