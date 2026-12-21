import { IconIdBadge2, IconSearch, IconX } from "@tabler/icons-react";
import { SkeletonLoading } from "@/03-widgets/SkeletonLoading";
import {
  CreateStaffButton,
  DeleteStaffButton,
  UpdatePasswordStaffButton,
  UpdateStaffButton,
} from "@/04-features/staff";
import { useAllStaff, useUpdateStaff } from "@/05-entities/staff";
import { useMyRestaurantId } from "@/05-entities/user";
import { DetailDrawer, InfoTable } from "@/06-shared/ui";
import {
  ActionIcon,
  Avatar,
  Badge,
  Box,
  Grid,
  Group,
  Stack,
  Switch,
  Table,
  Tabs,
  Text,
  TextInput,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";

import { useMemo, useState } from "react";
import { StaffTableHeaderData } from "../../config/TablesData";
import { calculatePageItems, formatPhoneNumber } from "@/06-shared/utils";
import { toast } from "react-toastify";

type StaffTabs = "all" | "waiter" | "cook" | "storekeeper" | "notWorking";

export const AdminStaffPage = () => {
  const [activeTab, setActiveTab] = useState<StaffTabs>("all");
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [selectedStaffId, setSelectedStaffId] = useState<number | null>(null);
  const [drawerOpened, { open: openDrawer, close: closeDrawer }] =useDisclosure();
  const isLgScreen = useMediaQuery("(min-width: 1200px)");

  const restId = useMyRestaurantId();
  const { data: allStaffList, isPending: isAllStaffPending } = useAllStaff(restId);
  const { mutate: updateStaff, isPending: isUpdatePending } = useUpdateStaff();

  const filteredAllStaffList = useMemo(() => {
    return allStaffList?.filter((staff) => {
      const tabOk =
        activeTab === "all" ||
        (activeTab === "notWorking"
          ? !staff.is_active
          : staff.role === activeTab);

      const query = search.trim().toLowerCase();
      const queryDigits = query.replace(/\D/g, "");
      const name = `${staff.first_name} ${staff.last_name}`.toLowerCase();
      const phoneDigits = staff.phone_number.replace(/\D/g, "");

      const searchOk =
        !query ||
        name.includes(query) ||
        (queryDigits && phoneDigits.includes(queryDigits));

      return tabOk && searchOk;
    });
  }, [allStaffList, activeTab, search]);

  const itemsPerPage = 10;
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const pagedStaffList = filteredAllStaffList?.slice(startIndex, endIndex);

  const tableBodyRows = pagedStaffList?.map((staff) => (
    <Table.Tr
      onClick={() => {
        (setSelectedStaffId(staff.id), openDrawer());
      }}
      key={staff.id}
      className={`
        border-b! border-b-gray-200! cursor-pointer
        ${selectedStaffId === staff.id ? "bg-teal-50!" : ""}
      `}
    >
      <Table.Td>
        <Group>
          <Avatar variant="light" color="teal.1" size="sm">
            {staff.first_name.charAt(0)}
            {staff.last_name.charAt(0)}
          </Avatar>
          <Text size="sm" fw={500}>
            {staff.first_name} {staff.last_name}
          </Text>
        </Group>
      </Table.Td>

      <Table.Td>
        <Text size="xs" c="gray">
          {formatPhoneNumber(staff.phone_number)}
        </Text>
      </Table.Td>

      <Table.Td>
        {staff.role === "waiter" ? (
          <Badge bg="#e7f5ff" size="sm">
            <Text tt="capitalize" size="xs" fw={600} c="#1864ab">
              Официант
            </Text>
          </Badge>
        ) : staff.role === "cook" ? (
          <Badge bg="#fff4e6" size="sm">
            <Text tt="capitalize" size="xs" fw={600} c="#d9480f">
              Повар
            </Text>
          </Badge>
        ) : (
          <Badge bg="#f3f0ff" size="sm">
            <Text tt="capitalize" size="xs" fw={600} c="#5f3dc4">
              Склад
            </Text>
          </Badge>
        )}
      </Table.Td>

      <Table.Td>
        {staff.is_active ? (
          <Badge
            color="gray.3"
            c={"dark"}
            variant="outline"
            leftSection={
              <div className="w-1.5 h-1.5 bg-[#40c057] rounded-full"></div>
            }
          >
            <Text fw={500} tt={"capitalize"} size="xs">
              Работает
            </Text>
          </Badge>
        ) : (
          <Badge
            color="gray.3"
            c={"gray"}
            variant="outline"
            leftSection={
              <div className="w-1.5 h-1.5 bg-[#adb5bd] rounded-full"></div>
            }
          >
            <Text fw={500} tt={"initial"} size="xs">
              Отключён
            </Text>
          </Badge>
        )}
      </Table.Td>
    </Table.Tr>
  ));

  const { TotalPages, fromItemsIndex, toItemsIndex } = calculatePageItems(
    page,
    filteredAllStaffList?.length ?? 0,
    pagedStaffList?.length ?? 0,
    itemsPerPage,
  );

  const selectedStaff = pagedStaffList?.find(
    (staff) => staff.id === selectedStaffId,
  );

  return (
    <Stack gap="lg">
      <Group justify="space-between" align="flex-end">
        <Stack gap={0}>
          <Text size="xl" fw={600}>
            Сотрудники
          </Text>
          <Text size="sm" c="gray">
            Отключённый сотрудник не сможет войти, история заказов сохранится
          </Text>
        </Stack>

        <CreateStaffButton />
      </Group>

      {isAllStaffPending ? (
        <SkeletonLoading />
      ) : (
        <>
          <Group justify="space-between">
            <TextInput
              placeholder="Имя или телефон"
              w={300}
              leftSection={<IconSearch size={16} />}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
                closeDrawer();
                setSelectedStaffId(null);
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
                  setActiveTab(tab as StaffTabs);
                  setPage(1);
                  closeDrawer();
                  setSelectedStaffId(null);
                }
              }}
            >
              <Tabs.List>
                <Tabs.Tab value="all" fw={500} c={"dark"} px={"xs"}>
                  Все
                </Tabs.Tab>

                <Tabs.Tab value="waiter" fw={500} c={"dark"} px={"xs"}>
                  Официанты
                </Tabs.Tab>

                <Tabs.Tab value="cook" fw={500} c={"dark"} px={"xs"}>
                  Повара
                </Tabs.Tab>

                <Tabs.Tab value="storekeeper" fw={500} c={"dark"} px={"xs"}>
                  Склад
                </Tabs.Tab>

                <Tabs.Tab value="notWorking" fw={500} c={"dark"} px={"xs"}>
                  Отключённые
                </Tabs.Tab>
              </Tabs.List>
            </Tabs>
          </Group>

          <Grid>
            <Grid.Col span={{ base: 12, lg: 8.5 }}>
              <InfoTable
                emptyStateIcon={<IconIdBadge2 size={24} color="gray" />}
                emptyStateText={
                  allStaffList?.length === 0
                    ? "Сотрудников пока нет"
                    : filteredAllStaffList?.length === 0 
                      ? "Ничего не найдено"
                      : "Сотрудников нет"
                  }
                emptyStateDescription={allStaffList?.length === 0 ? "Добавьте официантов, поваров и кладовщиков — они войдут по телефону и паролю." : ""}
                emptyStateButton={allStaffList?.length === 0 && <CreateStaffButton />}
                headerRowsArray={StaffTableHeaderData}
                bodyRows={tableBodyRows}
                currentPage={page}
                fromItems={fromItemsIndex}
                totalPages={TotalPages}
                toItems={toItemsIndex}
                totalItems={filteredAllStaffList?.length ?? 0}
                isContentLoading={isAllStaffPending}
                tableHeight={500}
                onPageChange={(newPage) => {
                  setPage(newPage);
                  closeDrawer();
                  setSelectedStaffId(null);
                }}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, lg: 3.5 }}>
              <DetailDrawer
                drawerTitle="Сотрудник"
                EmptyStateIcon={IconIdBadge2}
                emptyStateText="Выберите сотрудника, чтобы увидеть детали и действия"
                isDrawerOpen={drawerOpened}
                onDrawerClose={closeDrawer}
                content={selectedStaff && (
                  <Stack>
                    <Group
                      p="md"
                      justify="space-between"
                      className="border-b border-gray-200"
                    >
                      <Group gap={12}>
                        <Avatar variant="light" color="teal.1" size="lg">
                          <Text fw={600} size="lg">
                            {selectedStaff?.first_name.charAt(0)}
                            {selectedStaff?.last_name.charAt(0)}
                          </Text>
                        </Avatar>

                        <Stack gap={3}>
                          <Text fw={600} c={"dark"}>
                            {selectedStaff.first_name}{" "}
                            {selectedStaff.last_name}
                          </Text>
                          {selectedStaff.role === "waiter" ? (
                            <Badge bg="#e7f5ff" size="sm">
                              <Text
                                tt="capitalize"
                                size="xs"
                                fw={600}
                                c="#1864ab"
                              >
                                Официант
                              </Text>
                            </Badge>
                          ) : selectedStaff.role === "cook" ? (
                            <Badge bg="#fff4e6" size="sm">
                              <Text
                                tt="capitalize"
                                size="xs"
                                fw={600}
                                c="#d9480f"
                              >
                                Повар
                              </Text>
                            </Badge>
                          ) : (
                            <Badge bg="#f3f0ff" size="sm">
                              <Text
                                tt="capitalize"
                                size="xs"
                                fw={600}
                                c="#5f3dc4"
                              >
                                Склад
                              </Text>
                            </Badge>
                          )}
                        </Stack>
                      </Group>

                      {isLgScreen && (
                        <ActionIcon
                          variant="transparent"
                          c="gray"
                          size="lg"
                          className="hover:bg-gray-100!"
                          onClick={() => {
                            closeDrawer();
                            setSelectedStaffId(null);
                          }}
                        >
                          <IconX size={16} />
                        </ActionIcon>
                      )}
                    </Group>

                    <Stack
                      px="md"
                      pb="md"
                      justify="space-between"
                      className="border-b border-gray-200"
                    >
                      <Stack gap={0}>
                        <Text size="xs" c="gray">
                          Телефон (логин)
                        </Text>
                        <Text size="sm" fw={500}>
                          {selectedStaff &&
                            formatPhoneNumber(selectedStaff.phone_number)}
                        </Text>
                      </Stack>

                      <Group justify="space-between">
                        <Stack gap={0}>
                          <Text size="sm" fw={500}>
                            {selectedStaff.is_active
                              ? "Работает"
                              : "Отключён от системы"}
                          </Text>
                          <Text c="gray" size="xs">
                            {selectedStaff.is_active
                              ? "Может входить в систему"
                              : "Войти не сможет, история сохранится"}
                          </Text>
                        </Stack>

                        <Box className="cursor-pointer!">
                          <Switch
                            disabled={isUpdatePending}
                            withThumbIndicator={false}
                            checked={selectedStaff?.is_active ?? false}
                            onChange={() => {
                              if (!selectedStaff) return;
                              updateStaff(
                                {
                                  id: selectedStaff.id,
                                  data: { is_active: !selectedStaff.is_active },
                                },
                                {
                                  onSuccess: () => {
                                    if (selectedStaff.is_active) {
                                      toast.success(
                                        `${selectedStaff.first_name} ${selectedStaff.last_name} отключён от системы`,
                                      );
                                    } else {
                                      toast.success(
                                        `${selectedStaff.first_name} ${selectedStaff.last_name} снова работает`,
                                      );
                                    }
                                  },
                                },
                              );
                            }}
                          />
                        </Box>
                      </Group>
                    </Stack>
                  </Stack>
                )}
                actions={selectedStaff && (
                  <Stack p="md" gap="sm">
                    <UpdateStaffButton oldData={selectedStaff} />

                    <UpdatePasswordStaffButton staff={selectedStaff} />

                      <DeleteStaffButton staff={selectedStaff}
                        afterDelete={() => {
                          closeDrawer();
                          setPage(1);
                        }}
                      />
                  </Stack>
                )}
                cardHeight={360}
              />
            </Grid.Col>
          </Grid>
        </>
      )}
    </Stack>
  );
};
