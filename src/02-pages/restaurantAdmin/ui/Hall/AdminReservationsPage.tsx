import { IconCalendarEvent, IconCheck, IconCopy, IconPhone, IconX } from "@tabler/icons-react";
import {
  formatDurationHours,
  formatReservationDate,
  useReservations,
  type ReservationParams,
} from "@/05-entities/reservations";
import { DetailDrawer, InfoTable } from "@/06-shared/ui";
import {
  calculatePageItems,
  formatPhoneNumber,
  getTodayDate,
  getWeekDay,
} from "@/06-shared/utils";
import {
  ActionIcon,
  Avatar,
  Badge,
  Grid,
  Group,
  Stack,
  Table,
  Tabs,
  Text,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";

import { useState } from "react";
import { ReservationsTableHeaderData } from "../../config/TablesData";
import { toast } from "react-toastify";
import {
  CancelReservationButton,
  ToggleResStatusButton,
} from "@/04-features/reservations";

type ReservationTabs = "all" | "pending" | "confirmed" | "today" | "expired";
type StatusInTabs = Exclude<ReservationTabs, "today">;
const statusByTab: Record<StatusInTabs, ReservationParams["status"]> = {
  all: undefined,
  pending: "pending",
  confirmed: "confirmed",
  expired: "expired",
};

export const AdminReservationsPage = () => {
  const [activeTab, setActiveTab] = useState<ReservationTabs>("all");
  const [page, setPage] = useState(1);
  const [selectedResId, setSelectedResId] = useState<number | null>(null);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [drawerOpened, { open: openDrawer, close: closeDrawer }] = useDisclosure();
  const isLgScreen = useMediaQuery("(min-width: 1200px)");

  const getResFilters = (tab: ReservationTabs): Partial<ReservationParams> => {
    if (tab === "today") return { date: getTodayDate() };
    return { status: statusByTab[tab] };
  };
  const { data: reservations, isPending: isReservationsPending } = useReservations({ ...getResFilters(activeTab), page: page });

  const selectedReservation = reservations?.results.find(
    (res) => res.id === selectedResId,
  );

  const tableBodyRows = reservations?.results.map((res) => (
    <Table.Tr
      key={res.id}
      className={`cursor-pointer border-b! border-b-gray-200! 
        ${res.status === "completed" ? "opacity-50" : ""}
        ${res.status === "cancelled" ? "opacity-50" : ""}
        ${res.status === "expired" ? "opacity-50" : ""}
        ${selectedReservation?.id === res.id ? "bg-teal-50!" : ""}
      `}
      onClick={() => {
        setSelectedResId(res.id);
        openDrawer();
      }}
    >
      <Table.Td>
        <Stack gap={0}>
          <Text size="xs" fw={600}>
            {res.reservation_time.slice(0, 5)}
          </Text>
          <Text c="gray" size="xs">
            {formatReservationDate(res.reservation_date)} ·{" "}
            {formatDurationHours(res.duration_hours)}
          </Text>
        </Stack>
      </Table.Td>

      <Table.Td>
        <Text size="xs" fw={500}>
          {String(res.table.number).padStart(2, "0")}
        </Text>
      </Table.Td>

      <Table.Td>
        <Stack gap={0}>
          <Text size="xs" fw={500}>
            {res.client.first_name} {res.client.last_name}
          </Text>
          <Text size="xs" c="gray">
            {formatPhoneNumber(res.client.phone_number)}
          </Text>
        </Stack>
      </Table.Td>

      <Table.Td>
        <Text fw={500} size="xs">
          {res.guests_count}
        </Text>
      </Table.Td>

      <Table.Td>
        {res.status === "pending" ? (
          <Badge
            color="gray.4"
            variant="outline"
            leftSection={
              <div className="w-1.5 h-1.5 bg-[#fab005] rounded-full"></div>
            }
          >
            <Text fw={500} tt={"capitalize"} size="xs" c="dark">
              Ожидает
            </Text>
          </Badge>
        ) : res.status === "cancelled" ? (
          <Badge
            color="gray.4"
            variant="outline"
            leftSection={
              <div className="w-1.5 h-1.5 bg-[#fa5252] rounded-full"></div>
            }
          >
            <Text fw={500} tt="capitalize" size="xs" c="dark">
              Отменена
            </Text>
          </Badge>
        ) : res.status === "confirmed" ? (
          <Badge
            color="gray.4"
            variant="outline"
            leftSection={
              <div className="w-1.5 h-1.5 bg-[#40c057] rounded-full"></div>
            }
          >
            <Text fw={500} tt="capitalize" size="xs" c="dark">
              Подтверждена
            </Text>
          </Badge>
        ) : res.status === "expired" ? (
          <Badge
            color="gray.4"
            variant="outline"
            leftSection={
              <div className="w-1.5 h-1.5 bg-[#7C3AED] rounded-full"></div>
            }
          >
            <Text fw={500} tt="capitalize" size="xs" c="dark">
              Просрочена
            </Text>
          </Badge>
        ) : (
          <Badge
            color="gray.4"
            variant="outline"
            leftSection={
              <div className="w-1.5 h-1.5 bg-[#adb5bd] rounded-full"></div>
            }
          >
            <Text fw={500} tt="capitalize" size="xs" c="dark">
              Завершена
            </Text>
          </Badge>
        )}
      </Table.Td>
    </Table.Tr>
  ));

  const { TotalPages, fromItemsIndex, toItemsIndex } = calculatePageItems(
    page,
    reservations?.count ?? 0,
    reservations?.results.length ?? 0,
    10
  );

  const handleCopyPhone = async () => {
    if (phoneCopied) return;

    const phone = selectedReservation?.client.phone_number;
    if (!phone) return;
    await navigator.clipboard.writeText(phone);
    setPhoneCopied(true);
    toast.success("Номер скопирован");

    setTimeout(() => setPhoneCopied(false), 2500);
  };

  return (
    <Stack>
      <Group justify="space-between" align="flex-end">
        <Stack gap={0}>
          <Text size="xl" fw={600}>
            Брони
          </Text>
          <Text size="sm" c="gray">
            Гости бронируют через приложение — вы подтверждаете или отклоняете
          </Text>
        </Stack>

        <Group>
          <Tabs
            color="white"
            bg="gray.1"
            p={4}
            bdrs="sm"
            variant="pills"
            value={activeTab}
            onChange={(tab) => {
              if (tab) {
                setActiveTab(tab as ReservationTabs);
                setPage(1);
                closeDrawer();
                setSelectedResId(null);
              }
            }}
          >
            <Tabs.List>
              <Tabs.Tab value="all" fw={500} c="dark" px="xs">
                Все
              </Tabs.Tab>

              <Tabs.Tab value="expired" fw={500} c="dark" px="xs">
                Просроченные
              </Tabs.Tab>

              <Tabs.Tab value="pending" fw={500} c="dark" px="xs">
                Ожидают
              </Tabs.Tab>

              <Tabs.Tab value="confirmed" fw={500} c="dark" px="xs">
                Подтверждённые
              </Tabs.Tab>

              <Tabs.Tab value="today" fw={500} c="dark" px="xs">
                Сегодня
              </Tabs.Tab>
            </Tabs.List>
          </Tabs>
        </Group>
      </Group>

      <Grid>
        <Grid.Col span={{ base: 12, lg: 8.5 }}>
          <InfoTable
            emptyStateIcon={<IconCalendarEvent color="gray" size={18} />}
            emptyStateText="Броней нет"
            headerRowsArray={ReservationsTableHeaderData}
            bodyRows={tableBodyRows}
            fromItems={fromItemsIndex}
            toItems={toItemsIndex}
            totalPages={TotalPages}
            totalItems={reservations?.count ?? 0}
            currentPage={page}
            isContentLoading={isReservationsPending}
            onPageChange={(newPage) => {
              setPage(newPage);
              setSelectedResId(null);
              closeDrawer();
            }}
            tableHeight={560}
          />
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 3.5 }}>
          <DetailDrawer
            EmptyStateIcon={IconCalendarEvent}
            emptyStateText="Выберите бронь, чтобы увидеть детали и действия"
            isDrawerOpen={drawerOpened}
            onDrawerClose={closeDrawer}
            drawerTitle={`Бронь #${selectedReservation?.id}`}
            content={selectedReservation && (
              <Stack gap={0} p={0}>
                <Group p="md" justify="space-between" className="border-b border-gray-200">
                  <Group>
                    <Text size="xl" fw={600}>
                      Бронь #{selectedReservation.id}
                    </Text>
                    {selectedReservation.status === "pending" ? (
                      <Badge
                        color="gray.4"
                        variant="outline"
                        leftSection={
                          <div className="w-1.5 h-1.5 bg-[#fab005] rounded-full"></div>
                        }
                      >
                        <Text fw={500} tt="capitalize" size="xs" c="dark">
                          Ожидает
                        </Text>
                      </Badge>
                    ) : selectedReservation.status === "cancelled" ? (
                      <Badge
                        color="gray.4"
                        variant="outline"
                        leftSection={
                          <div className="w-1.5 h-1.5 bg-[#fa5252] rounded-full"></div>
                        }
                      >
                        <Text fw={500} tt="capitalize" size="xs" c="dark">
                          Отменена
                        </Text>
                      </Badge>
                    ) : selectedReservation.status === "confirmed" ? (
                      <Badge
                        color="gray.4"
                        variant="outline"
                        leftSection={
                          <div className="w-1.5 h-1.5 bg-[#40c057] rounded-full"></div>
                        }
                      >
                        <Text fw={500} tt="capitalize" size="xs" c="dark">
                          Подтверждена
                        </Text>
                      </Badge>
                    ) : selectedReservation.status === "expired" ? (
                      <Badge
                        color="gray.4"
                        variant="outline"
                        leftSection={
                          <div className="w-1.5 h-1.5 bg-[#7C3AED] rounded-full"></div>
                        }
                      >
                        <Text fw={500} tt="capitalize" size="xs" c="dark">
                          Просрочена
                        </Text>
                      </Badge>
                    ) : (
                      <Badge
                        color="gray.4"
                        variant="outline"
                        leftSection={
                          <div className="w-1.5 h-1.5 bg-[#adb5bd] rounded-full"></div>
                        }
                      >
                        <Text fw={500} tt="capitalize" size="xs" c="dark">
                          Завершена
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
                        setSelectedResId(null);
                      }}
                    >
                      <IconX size={16} />
                    </ActionIcon>
                  )}
                </Group>

                <Group
                  p="md"
                  className="border-b border-b-gray-200"
                  justify="space-between"
                >
                  <Group gap={12}>
                    <Avatar variant="light" color="teal.1">
                      <Text fw={600} size="sm">
                        {selectedReservation.client.first_name.charAt(0)}
                        {selectedReservation.client.last_name.charAt(0)}
                      </Text>
                    </Avatar>

                    <Stack gap={0}>
                      <Text size="xs" fw={600} c={"dark"}>
                        {selectedReservation.client.first_name}{" "}
                        {selectedReservation.client.last_name}
                      </Text>
                      <Text size="xs" c={"gray"}>
                        {formatPhoneNumber(selectedReservation.client.phone_number)}
                      </Text>
                    </Stack>
                  </Group>

                  <Group gap={10}>
                      <ActionIcon
                        component="a"
                        href={`tel:${selectedReservation.client.phone_number}`}
                        variant="outline"
                        c="gray"
                        color="gray.4"
                      >
                        <IconPhone size={14} />
                      </ActionIcon>

                      {isLgScreen && (
                        <ActionIcon
                          disabled={phoneCopied}
                          onClick={handleCopyPhone}
                          variant="outline"
                          c="gray"
                          color="gray.4"
                        >
                          {phoneCopied ? (
                            <IconCheck size={14} />
                          ) : (
                            <IconCopy size={14} />
                          )}
                        </ActionIcon>
                      )}
                  </Group>
                </Group>

                <Group
                  p="md"
                  className="border-b border-b-gray-200"
                  justify="space-between"
                >
                  <Stack>
                    <Stack gap={0}>
                      <Text c="gray" size="xs">
                        Дата
                      </Text>
                      {selectedReservation && (
                        <Text size="xs" fw={500}>
                          {getWeekDay(selectedReservation.reservation_date)}
                        </Text>
                      )}
                    </Stack>

                    <Stack gap={0}>
                      <Text c="gray" size="xs">
                        Стол
                      </Text>
                      <Text fw={500} size="xs">
                        № {selectedReservation?.table.number}
                      </Text>
                    </Stack>
                  </Stack>

                  <Stack>
                    <Stack gap={0}>
                      <Text c="gray" size="xs">
                        Время
                      </Text>
                      {selectedReservation && (
                        <Text size="xs" fw={500}>
                          {selectedReservation?.reservation_time.slice(0, 5)} ·{" "}
                          {formatDurationHours(
                            selectedReservation?.duration_hours,
                          )}
                        </Text>
                      )}
                    </Stack>

                    <Stack gap={0}>
                      <Text size="xs" c="gray">
                        Гостей
                      </Text>
                      <Text size="xs" fw={500}>
                        {selectedReservation?.guests_count}
                      </Text>
                    </Stack>
                  </Stack>
                </Group>
              </Stack>
            )}
            actions={selectedReservation && (
              <Stack p="sm" gap="sm">
                <ToggleResStatusButton
                  reservation={selectedReservation}
                  afterToggle={() => {
                    closeDrawer();
                  }}
                />

                <CancelReservationButton
                  reservation={selectedReservation}
                  afterCancel={() => {
                    closeDrawer();
                  }}
                />         
              </Stack>
            )}
            cardHeight={370}
          />
        </Grid.Col>
      </Grid>
    </Stack>
  );
};
