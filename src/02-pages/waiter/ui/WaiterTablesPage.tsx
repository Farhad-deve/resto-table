import { CreateOrderButton } from "@/04-features/orders";
import { useAllOpenOrders, useOrders, type Order, type OrderItem } from "@/05-entities/orders";
import {
  getNextReservationByTable,
  useReservations,
} from "@/05-entities/reservations";
import {
  formatTableSeatsName,
  TableCard,
  useTables,
} from "@/05-entities/tables";
import { useMe, useMyRestaurantId } from "@/05-entities/user";
import { BottomDrawer } from "@/06-shared/ui";
import {
  calculatePageItems,
  formatPrice,
  formatToElapsedTime,
  getCurrentTime,
  getGivenTime,
  getTodayDate,
} from "@/06-shared/utils";
import {
  Badge,
  Box,
  ColorSwatch,
  Grid,
  Group,
  Pagination,
  ScrollArea,
  Skeleton,
  Stack,
  Switch,
  Tabs,
  Text,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconBellRinging, IconCalendarEvent } from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const isActiveByTab = {
  all: undefined,
  free: "free",
  occupied: "occupied",
  reserved: "reserved",
};

type TablesTabs = "free" | "occupied" | "reserved" | "all";

export const WaiterTablesPage = () => {
  const [activeTab, setActiveTab] = useState<TablesTabs>("all");
  const [tablesPage, setTablesPage] = useState(1);
  const [selectedTableId, setSelectedTableId] = useState<number | null>(null);
  const [onlyMine, setOnlyMine] = useState(false);
  const navigate = useNavigate();
  const [drawerOpened, { open: openDrawer, close: closeDrawer }] = useDisclosure();

  const { data: user } = useMe();
  const restId = useMyRestaurantId();
  const { data: allTables, isPending: isAllTablesPending } = useTables(restId, {
    page: 1,
    page_size: 1
  });
  const { data: tables, isPending: isTablesPending } = useTables(restId, {
    page: tablesPage,
    date: getTodayDate(),
    time: getCurrentTime(),
    status: isActiveByTab[activeTab],
    ...(onlyMine ? { waiter: "me" as const } : {}),
  });
  const { data: allOpenOrders, isPending: isOpenOrdersPending } = useAllOpenOrders(restId);
  const { data: onlyMyOrders, isPending: isOnlyMyPending } = useOrders(restId, { status: "open", mine: true })
  const { data: onlyReservedTables, isPending: isOnlyReservedPending } = useTables(restId, { status: "reserved" });
  const { data: reservations, isPending: isReservationsPending } = useReservations({ date: getTodayDate() });

  const isAnyRequestPending =
    isAllTablesPending ||
    isTablesPending ||
    isOpenOrdersPending ||
    isReservationsPending ||
    isOnlyMyPending ||
    isOnlyReservedPending;

  const openOrder: Record<
    number,
    | {
        id: number;
        waiterId: number;
        waiterName: string;
        elapsedTime: string;
        totalOrderPrice: string;
        openUntil: string;
        orderItems: OrderItem[];
      }
    | undefined
  > = Object.fromEntries(
    allOpenOrders?.map((order) => [
      order.table,
      {
        id: order.id,
        waiterId: order.waiter,
        waiterName: order.waiter_name,
        elapsedTime: formatToElapsedTime(order.created_at),
        totalOrderPrice: formatPrice(Number(order.total_order_price)),
        openUntil: getGivenTime(order.created_at),
        orderItems: order.order_items,
      },
    ]) ?? [],
  );

  const reservedTableIds = new Set(
    onlyReservedTables?.results.map((table) => table.id),
  );
  const nextReservationByTable = getNextReservationByTable(
    reservations?.results ?? [],
  );

  const selectedTable = tables?.results.find(
    (table) => table.id === selectedTableId,
  );
  const nextReservationInSelectedTable = selectedTable && nextReservationByTable[selectedTable?.id];
  const myOrdersWithReadyDishes = (onlyMyOrders?.results ?? []).filter((order) =>
    order.order_items.some((item) => item.status === "ready"),
  );

  const readyDishesCount = (order: Order) => order.order_items.filter((item) => item.status === "ready").length;

  const { TotalPages, fromItemsIndex, toItemsIndex } = calculatePageItems(
    tablesPage,
    tables?.count ?? 0,
    tables?.results.length ?? 0,
    10,
  );

  const emptyTablesMessages = 
    allTables?.count === 0
      ? "В ресторане пока нет столов. Их добавляет администратор."
      : onlyMine
        ? "У вас нет подходящих столов"
        : "В этой категории столов нет";

  return (
    <Stack maw={1400} mx="auto" gap="lg">
      {myOrdersWithReadyDishes.length > 0 && (
        <Group
          bg="teal.8"
          justify="space-between"
          align="center"
          bdrs="sm"
          p="sm"
        >
          <Group c="white" wrap="nowrap" gap={10} miw={150}>
            <IconBellRinging size={24} />
            <Text fw={600} size="md">
              Готово к подаче
            </Text>
          </Group>

            <ScrollArea.Autosize scrollbars="x" scrollbarSize={3}>
              <Group wrap="nowrap" gap="sm">
                {myOrdersWithReadyDishes.map((o) => (
                  <Group
                    onClick={() => navigate(`/waiter/order/${o.id}`)}
                    key={o.id}
                    miw={95}
                    justify="center"
                    c="white"
                    bdrs="sm"
                    bg="#ffffff38"
                    p="xs"
                    align="center"
                    gap={8}
                    className="cursor-pointer"
                  >
                    <Text size="sm" fw={600}>
                      Стол {o.table_number}
                    </Text>
                    <Badge bg="white" c="teal.8" size="sm">
                      {readyDishesCount(o)}
                    </Badge>
                  </Group>
                ))}
              </Group>
            </ScrollArea.Autosize>
        </Group>
      )}

      <Group justify="space-between">
        <Group>
          <Group gap={8}>
            <ColorSwatch withShadow={false} size={8} color="#12b886" />
            <Text size="xs">Свободен</Text>
          </Group>

          <Group gap={8}>
            <ColorSwatch withShadow={false} size={8} color="#fa5252" />
            <Text size="xs">Занят</Text>
          </Group>

          <Group gap={8}>
            <ColorSwatch withShadow={false} size={8} color="#7950f2" />
            <Text size="xs">Бронь</Text>
          </Group>
        </Group>

        <Group>
          <Switch
            label="Только мои"
            withThumbIndicator={false}
            checked={onlyMine}
            onChange={(e) => {
              setOnlyMine(e.currentTarget.checked);
              setTablesPage(1);
              setSelectedTableId(null);
              closeDrawer();
            }}
          />

          <Tabs
            color="white"
            bg="gray.1"
            p={4}
            bdrs="sm"
            variant="pills"
            value={activeTab}
            onChange={(tab) => {
              if (tab) {
                setActiveTab(tab as TablesTabs);
                setTablesPage(1);
                setSelectedTableId(null);
                closeDrawer();
              }
            }}
          >
            <Tabs.List>
              <Tabs.Tab value="all" c="dark" fw={500} px="xs">
                Все
              </Tabs.Tab>

              <Tabs.Tab value="free" c="dark" fw={500} px="xs">
                Свободные
              </Tabs.Tab>

              <Tabs.Tab value="occupied" c="dark" fw={500} px="xs">
                Занятые
              </Tabs.Tab>

              <Tabs.Tab value="reserved" c="dark" fw={500} px="xs">
                Бронь
              </Tabs.Tab>
            </Tabs.List>
          </Tabs>

          <Group
            miw={300}
            justify="space-between"
            p="md"
            className="border border-gray-200 bg-white rounded-2xl shadow-md"
          >
            <Text size="xs" c={"gray"}>
              <span>{fromItemsIndex}</span>-<span>{toItemsIndex}</span> из{" "}
              {tables?.count}
            </Text>

            <Pagination.Root
              total={TotalPages}
              value={tablesPage}
              onChange={(newPage) => {
                setTablesPage(newPage);
                // setSelectedTableId(null);
                closeDrawer();
              }}
            >
              <Group>
                <Pagination.Previous />
                <Text size="xs">
                  {tablesPage} / {TotalPages}
                </Text>
                <Pagination.Next />
              </Group>
            </Pagination.Root>
          </Group>
        </Group>
      </Group>

      <Grid>
        {isAnyRequestPending ? (
          // Loading skeletons
          <Grid gap="md">
            <Grid.Col
              className="min-w-73.75! xs:min-w-71.25! sm:min-w-60! md:min-w-58.25! lg:min-w-46.25!"
              span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}
            >
              <Skeleton bdrs="md" w="100%" h={130} />
            </Grid.Col>
            <Grid.Col
              className="min-w-73.75! xs:min-w-71.25! sm:min-w-60! md:min-w-58.25! lg:min-w-46.25!"
              span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}
            >
              <Skeleton bdrs="md" w="100%" h={130} />
            </Grid.Col>
            <Grid.Col
              className="min-w-73.75! xs:min-w-71.25! sm:min-w-60! md:min-w-58.25! lg:min-w-46.25!"
              span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}
            >
              <Skeleton bdrs="md" w="100%" h={130} />
            </Grid.Col>
            <Grid.Col
              className="min-w-73.75! xs:min-w-71.25! sm:min-w-60! md:min-w-58.25! lg:min-w-46.25!"
              span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}
            >
              <Skeleton bdrs="md" w="100%" h={130} />
            </Grid.Col>
            <Grid.Col
              className="min-w-73.75! xs:min-w-71.25! sm:min-w-60! md:min-w-58.25! lg:min-w-46.25!"
              span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}
            >
              <Skeleton bdrs="md" w="100%" h={130} />
            </Grid.Col>
            <Grid.Col
              className="min-w-73.75! xs:min-w-71.25! sm:min-w-60! md:min-w-58.25! lg:min-w-46.25!"
              span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}
            >
              <Skeleton bdrs="md" w="100%" h={130} />
            </Grid.Col>
            <Grid.Col
              className="min-w-73.75! xs:min-w-71.25! sm:min-w-60! md:min-w-58.25! lg:min-w-46.25!"
              span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}
            >
              <Skeleton bdrs="md" w="100%" h={130} />
            </Grid.Col>
            <Grid.Col
              className="min-w-73.75! xs:min-w-71.25! sm:min-w-60! md:min-w-58.25! lg:min-w-46.25!"
              span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}
            >
              <Skeleton bdrs="md" w="100%" h={130} />
            </Grid.Col>
            <Grid.Col
              className="min-w-73.75! xs:min-w-71.25! sm:min-w-60! md:min-w-58.25! lg:min-w-46.25!"
              span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}
            >
              <Skeleton bdrs="md" w="100%" h={130} />
            </Grid.Col>
            <Grid.Col
              className="min-w-73.75! xs:min-w-71.25! sm:min-w-60! md:min-w-58.25! lg:min-w-46.25!"
              span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}
            >
              <Skeleton bdrs="md" w="100%" h={130} />
            </Grid.Col>
            <Grid.Col
              className="min-w-73.75! xs:min-w-71.25! sm:min-w-60! md:min-w-58.25! lg:min-w-46.25!"
              span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}
            >
              <Skeleton bdrs="md" w="100%" h={130} />
            </Grid.Col>
            <Grid.Col
              className="min-w-73.75! xs:min-w-71.25! sm:min-w-60! md:min-w-58.25! lg:min-w-46.25!"
              span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}
            >
              <Skeleton bdrs="md" w="100%" h={130} />
            </Grid.Col>
          </Grid>
        ) : (
          <>
            {tables?.results.length === 0 ? (
              <Stack w="100%" h={200} align="center" justify="center" className="border! border-gray-400! border-dashed! rounded-lg">
                <Text size="sm" c="gray">{emptyTablesMessages}</Text>
              </Stack>
            ) : (
              tables?.results.map((table) => {
                const order = openOrder[table.id];
                const isMyOrder = order && user ? order.waiterId === user.id : undefined;
                const isReservedTable = reservedTableIds.has(table.id);
                const nextReservation = nextReservationByTable[table.id];
                return (
                  <Grid.Col
                    key={table.id}
                    span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}
                  >
                    <Box
                      onClick={() => {
                        if (isMyOrder) {
                          navigate(`/waiter/order/${order?.id}`);
                          return;
                        }
                        if (order && !isMyOrder) {
                          toast.info(`Этот стол обслуживает ${order.waiterName}`);
                          return;
                        }

                        openDrawer();
                        setSelectedTableId(table.id);
                      }}
                    >
                      <TableCard
                        table={table}
                        elapsedTime={order?.elapsedTime}
                        totalPrice={order?.totalOrderPrice}
                        readyDishesNumber={
                          order?.orderItems.filter((o) => o.status === "ready")
                            .length
                        }
                        orderItemsLength={order?.orderItems.length}
                        guestsCount={nextReservation?.guests_count}
                        clientName={`${nextReservation?.client.first_name} ${nextReservation?.client.last_name}`}
                        isReserved={isReservedTable}
                        reservationTime={`${nextReservation?.reservation_time.slice(0, 5)}`}
                        isSelected={selectedTableId === table.id}
                        isMyOrder={isMyOrder}
                        waiterName={isMyOrder === false ? order?.waiterName : undefined}
                      />
                    </Box>
                  </Grid.Col>
                );
              })
            )}

            <BottomDrawer
              drawerOpened={drawerOpened}
              onDrawerClose={() => {
                (closeDrawer(), setSelectedTableId(null));
              }}
              content={
                selectedTable && (
                  <Stack gap={5}>
                    <Title>Открыть стол {selectedTable?.number}</Title>
                    <Text c="gray" size="sm">
                      до {selectedTable?.seats}{" "}
                      {formatTableSeatsName(selectedTable?.seats)}
                    </Text>
                    {nextReservationInSelectedTable && (
                      <Group gap={10} bdrs="md" p="sm" bg="#f3f0ff">
                        <IconCalendarEvent size={16} color="#6741d9" />
                        <Text c="#6741d9" size="xs" fw={600}>Бронь на {nextReservationInSelectedTable.reservation_time.slice(0, 5)} · {nextReservationInSelectedTable.client.first_name} {nextReservationInSelectedTable.client.last_name} · {nextReservationInSelectedTable.guests_count} гост.</Text>
                      </Group>
                    )}
                  </Stack>
                )
              }
              actions={
                selectedTable && (
                  <Stack>
                    <CreateOrderButton table={selectedTable} />
                  </Stack>
                )
              }
            />
          </>
        )}
      </Grid>
    </Stack>
  );
};
