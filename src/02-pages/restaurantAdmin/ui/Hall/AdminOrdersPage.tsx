import { IconCash, IconBellRinging, IconCheck, IconChecks, IconClock, IconCreditCard, IconReceipt, IconRefresh, IconSoup, IconX } from "@tabler/icons-react";
import { useOrders, type OrderParams } from "@/05-entities/orders";
import { useMyRestaurantId } from "@/05-entities/user";
import { DetailDrawer, InfoTable } from "@/06-shared/ui";
import {
  ActionIcon,
  Badge,
  Button,
  Grid,
  Group,
  ScrollArea,
  Stack,
  Table,
  Tabs,
  Text,
} from "@mantine/core";

import { useState } from "react";
import { OrdersTableHeaderData } from "../../config/TablesData";
import {
  calculatePageItems,
  formatPrice,
  getGivenDate,
  getGivenTime,
} from "@/06-shared/utils";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import {
  DeleteOrderButton,
  ToggleOrderStatusButton,
} from "@/04-features/orders";

type OrderTabs = "open" | "closed" | "all";
const statusByTab: Record<OrderTabs, OrderParams["status"]> = {
  all: undefined,
  open: "open",
  closed: "closed",
};

export const AdminOrdersPage = () => {
  const [activeTab, setActiveTab] = useState<OrderTabs>("open");
  const [page, setPage] = useState(1);
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);
  const restId = useMyRestaurantId();
  const { data: orders, isPending: isOrdersPending, refetch: ordersRefetch, isFetching: isOrdersFetching } = useOrders(restId, {
    status: statusByTab[activeTab],
    page: page,
  });
  const [drawerOpened, { open: openDrawer, close: closeDrawer }] = useDisclosure();
  const isLgScreen = useMediaQuery("(min-width: 1200px)");

  const selectedOrder = orders?.results.find((o) => o.id === selectedOrderId);

  const tableBodyRows = orders?.results.map((order) => {
    const readyOrderItemsCount = order.order_items.filter(
      (o) => o.status === "ready",
    ).length;
    return (
      <Table.Tr
        key={order.id}
        className={`cursor-pointer border-b! border-b-gray-200! ${selectedOrder?.id === order.id ? "bg-teal-50!" : ""}`}
        onClick={() => {
          openDrawer();
          setSelectedOrderId(order.id);
        }}
      >
        <Table.Td>
          <Text fw={600} size="xs">
            #{order.id}
          </Text>
        </Table.Td>

        <Table.Td>
          <Text fw={500} size="xs">
            {String(order.table_number).padStart(2, "0")}
          </Text>
        </Table.Td>

        <Table.Td>
          <Group>
            <Text size="xs">{order.order_items.length} шт.</Text>
            {readyOrderItemsCount > 0 && (
              <Badge
                color="green.1"
                c="teal.9"
                size="xs"
                leftSection={<IconBellRinging size={10} />}
              >
                {readyOrderItemsCount}
              </Badge>
            )}
          </Group>
        </Table.Td>

        <Table.Td>
          <Stack gap={0}>
            <Text size="xs">{order.waiter_name}</Text>
            <Text size="xs" c="gray">
              {getGivenDate(order.created_at)} {getGivenTime(order.created_at)}{" "}
              {order.closed_at && (
                <span>→ {getGivenTime(order.closed_at)}</span>
              )}
            </Text>
          </Stack>
        </Table.Td>

        <Table.Td>
          {order.payment_method === "cash" ? (
            <Group gap={5} align="center">
              <IconCash color="gray" size={14} />
              <Text c="gray" size="xs">
                Наличные
              </Text>
            </Group>
          ) : order.payment_method === "card" ? (
            <Group gap={5}>
              <IconCreditCard color="gray" size={14} />
              <Text c="gray" size="xs">
                Карта
              </Text>
            </Group>
          ) : (
            <Text c="gray" size="xs">
              ——
            </Text>
          )}
        </Table.Td>

        <Table.Td>
          {order.status === "open" ? (
            <Badge
              color="gray.4"
              c={"dark"}
              variant="outline"
              leftSection={
                <div className="w-1.5 h-1.5 bg-[#40c057] rounded-full"></div>
              }
            >
              <Text fw={500} tt={"capitalize"} size="xs">
                Открыт
              </Text>
            </Badge>
          ) : (
            <Badge
              color="gray.4"
              c="gray"
              variant="outline"
              leftSection={
                <div className="w-1.5 h-1.5 bg-[#797e83] rounded-full"></div>
              }
            >
              <Text fw={500} tt={"initial"} size="xs">
                Закрыт
              </Text>
            </Badge>
          )}
        </Table.Td>

        <Table.Td>
          <Text size="xs" fw={500}>
            {formatPrice(Number(order.total_order_price))} сум
          </Text>
        </Table.Td>
      </Table.Tr>
    );
  });

  const { TotalPages, fromItemsIndex, toItemsIndex } = calculatePageItems(
    page,
    orders?.count ?? 0,
    orders?.results.length ?? 0,
    10,
  );

  return (
    <>
      <Stack gap="lg">
        <Group justify="space-between" align="flex-end">
          <Stack gap={0}>
            <Text size="xl" fw={600}>
              Заказы
            </Text>
            <Text size="sm" c="gray">
              Сначала новые · обновляется при заходе на страницу
            </Text>
          </Stack>

          <Group>
            <Button color="gray.4" bg="white" c="dark" variant="outline" disabled={isOrdersFetching} onClick={() => { ordersRefetch() }}>
              <Group gap={10}>
                <div className={`${isOrdersFetching ? "animate-spin" : ""}`}><IconRefresh size={18} /></div>
                Обновить
              </Group>
            </Button>

            <Tabs
              color="white"
              bg={"gray.1"}
              p={4}
              bdrs={"sm"}
              variant="pills"
              value={activeTab}
              onChange={(tab) => {
                if (tab) {
                  setActiveTab(tab as OrderTabs);
                  setPage(1);
                  closeDrawer();
                  setSelectedOrderId(null);
                }
              }}
            >
              <Tabs.List>
                <Tabs.Tab value="open" fw={500} c={"dark"} px={"xs"}>
                  Активные
                </Tabs.Tab>

                <Tabs.Tab value="closed" fw={500} c={"dark"} px={"xs"}>
                  Закрытые
                </Tabs.Tab>

                <Tabs.Tab value="all" fw={500} c={"dark"} px={"xs"}>
                  Все
                </Tabs.Tab>
              </Tabs.List>
            </Tabs>
          </Group>
        </Group>

        <Grid>
          <Grid.Col span={{ base: 12, lg: 8.5 }}>
            <InfoTable
              emptyStateText="Заказов нет"
              emptyStateIcon={<IconReceipt color="gray" size={18} />}
              currentPage={page}
              headerRowsArray={OrdersTableHeaderData}
              isContentLoading={isOrdersPending}
              fromItems={fromItemsIndex}
              toItems={toItemsIndex}
              totalItems={orders?.count ?? 0}
              totalPages={TotalPages}
              onPageChange={(newPage) => {
                setPage(newPage);
                setSelectedOrderId(null);
                closeDrawer();
              }}
              bodyRows={tableBodyRows}
              tableHeight={560}
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, lg: 3.5 }}>
            <DetailDrawer
              EmptyStateIcon={IconReceipt}
              emptyStateText="Выберите заказ, чтобы увидеть блюда и детали"
              isDrawerOpen={drawerOpened}
              onDrawerClose={closeDrawer}
              drawerTitle={`Заказ #${selectedOrder?.id}`}
              cardHeight={490}
              content={selectedOrder && (
                <Stack p={0}>
                  <Group
                    p="md"
                    justify="space-between"
                    className="border-b border-gray-200"
                  >
                    <Group>
                      <Text fw={600}>Заказ #{selectedOrder.id}</Text>

                      {selectedOrder.status === "open" ? (
                        <Badge
                          color="gray.4"
                          variant="outline"
                          leftSection={
                            <div className="w-1.5 h-1.5 bg-[#40c057] rounded-full"></div>
                          }
                        >
                          <Text fw={500} tt="capitalize" size="xs" c="gray">
                            Открыт
                          </Text>
                        </Badge>
                      ) : (
                        <Badge
                          color="gray.4"
                          variant="outline"
                          leftSection={
                            <div className="w-1.5 h-1.5 bg-[#797e83] rounded-full"></div>
                          }
                        >
                          <Text fw={500} tt="capitalize" size="xs" c="gray">
                            Закрыт
                          </Text>
                        </Badge>
                      )}
                    </Group>

                    {isLgScreen && (
                      <ActionIcon
                        variant="transparent"
                        c="gray"
                        size="lg"
                        className="hover:bg-gray-100!"
                        onClick={() => {
                          closeDrawer();
                          setSelectedOrderId(null);
                        }}
                      >
                        <IconX size={16} />
                      </ActionIcon>
                    )}
                  </Group>

                  <Group px="md" pb="md" justify="space-between">
                    <Stack gap={0}>
                      <Text c="gray" size="xs">
                        Стол
                      </Text>
                      <Text fw={600} size="xs">
                        {selectedOrder.table_number}
                      </Text>
                    </Stack>

                    <Stack gap={0}>
                      <Text c="gray" size="xs">
                        Официант
                      </Text>
                      <Text fw={600} size="xs">
                        {selectedOrder.waiter_name}
                      </Text>
                    </Stack>

                    <Stack gap={0}>
                      <Text c="gray" size="xs">
                        Оплата
                      </Text>
                      <Text fw={600} size="xs">
                        {selectedOrder.payment_method === "cash"
                          ? "Наличные"
                          : selectedOrder.payment_method === "card"
                            ? "Карта"
                            : "——"}
                      </Text>
                    </Stack>
                  </Group>

                  <Group
                    mx="sm"
                    pt="sm"
                    className="border rounded-xl border-gray-300"
                  >
                    <ScrollArea
                      w="100%"
                      h={140}
                      scrollbarSize={9}
                      type="always"
                      scrollbars="y"
                    >
                      <Stack>
                        {(selectedOrder.order_items.length ?? 0) > 0 ? (
                          <Stack>
                            {selectedOrder.order_items.map((item) => (
                              <Group
                                key={item.id}
                                justify="space-between"
                                px="sm" gap="lg"
                              >
                                <Group flex={1} justify="space-between">
                                  <Group gap={10}>
                                    <Text size="sm" fw={500}>
                                      {item.quantity}x
                                    </Text>
                                    <Stack gap={0}>
                                      <Text m={0} size="sm">
                                        {item.dish}
                                      </Text>
                                      <Text m={0} size="xs" c="yellow.9">
                                        {item.note}
                                      </Text>
                                    </Stack>
                                  </Group>

                                  {item.status === "ready" ? (
                                    <Badge
                                      color="green.1"
                                      rightSection={<IconCheck size={10} />}
                                    >
                                      <Text c="teal.9" size="sm" tt="capitalize">Готов</Text>
                                    </Badge>
                                  ) : item.status === "served" ? (
                                    <Badge
                                      color="green.3"
                                      rightSection={<IconChecks size={10} />}
                                    >
                                      <Text c="teal.9" size="sm" tt="capitalize">Подан</Text>
                                    </Badge>
                                  ) : (
                                    <Badge
                                      size="sm"
                                      tt="capitalize"
                                      color="blue.1"
                                      c="blue.9"
                                      rightSection={<IconClock size={10} />}
                                    >
                                      <span>На</span>{" "}
                                      <span className="lowercase">кухне</span>
                                    </Badge>
                                  )}
                                </Group>

                                <Text size="xs" fw={500}>
                                  {formatPrice(Number(item.dish_price))} сум
                                </Text>
                              </Group>
                            ))}
                          </Stack>
                        ) : (
                          <Stack
                            align="center"
                            justify="center"
                            gap={0}
                            h={140}
                          >
                            <IconSoup color="gray" size={22} />
                            <Text c="gray" size="sm" ta="center">
                              Блюд нет
                            </Text>
                          </Stack>
                        )}
                      </Stack>
                    </ScrollArea>

                    <Group
                      p="sm"
                      className="border-t border-gray-200"
                      justify="space-between"
                      w="100%"
                    >
                      <Text fw={500} c="gray" size="xs">
                        Итого
                      </Text>
                      <Text fw={600}>
                        {formatPrice(Number(selectedOrder.total_order_price))}{" "}
                        сум
                      </Text>
                    </Group>
                  </Group>
                </Stack>
              )}
              actions={selectedOrder && (
                <Stack gap="sm" px="md" py="sm">
                  <ToggleOrderStatusButton
                    order={selectedOrder}
                    afterToggle={() => {
                      closeDrawer();
                      setPage(1);
                    }}
                  />
  
                  <DeleteOrderButton
                    order={selectedOrder}
                    afterDelete={() => {
                      closeDrawer();
                      setPage(1);
                    }}
                  />
                </Stack>
              )}
            />
          </Grid.Col>
        </Grid>
      </Stack>
    </>
  );
};
