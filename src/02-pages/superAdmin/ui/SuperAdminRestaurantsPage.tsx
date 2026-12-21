import { IconCircleCheck, IconPlayerPause, IconSearch, IconBuildingStore, IconUserExclamation, IconX } from "@tabler/icons-react";
import { useState } from "react";
import {
  ActionIcon,
  Avatar,
  Badge,
  Card,
  Grid,
  Group,
  Stack,
  Table,
  Tabs,
  Text,
  TextInput,
  ThemeIcon,
  Title,
} from "@mantine/core";
import {
  useDebouncedValue,
  useDisclosure,
  useMediaQuery,
} from "@mantine/hooks";

import { SkeletonLoading } from "@/03-widgets/SkeletonLoading";
import {
  CreateRestaurantButton,
  DeleteRestaurantButton,
  ToggleActiveRestaurantButton,
  UpdateRestaurantButton,
} from "@/04-features/restaurant";
import {
  useRestaurants,
  useSuperAStats,
} from "@/05-entities/restaurant";
import { InfoTable, DetailDrawer } from "@/06-shared/ui";
import { formatPhoneNumber, calculatePageItems } from "@/06-shared/utils";
import { RestaurantsTableHeaderData } from "../config/TableData";

const isActiveByTab = {
  all: undefined,
  active: true,
  inactive: false,
};

type RestaurantTabs = "all" | "active" | "inactive";

export const SuperAdminRestaurantsPage = () => {
  const [activeTab, setActiveTab] = useState<RestaurantTabs>("all");
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebouncedValue(search, 500);

  const { data: restaurants, isPending: isRestaurantsPending } = useRestaurants(
    {
      is_active: isActiveByTab[activeTab],
      page: page,
      search: debouncedSearch,
    },
  );
  const { data: stats, isLoading: isStatsLoading } = useSuperAStats(true);

  const [drawerOpened, { open: openDrawer, close: closeDrawer }] = useDisclosure();

  const isLgScreen = useMediaQuery("(min-width: 1200px)");

  const selectedRestaurant = restaurants?.results.find((rest) => rest.id === selectedRestaurantId);

  const bodyRows = restaurants?.results.map((rest) => (
    <Table.Tr
      key={rest.id}
      className={`cursor-pointer border-b! border-[#f1f3f5]! ${!rest.is_active ? "opacity-45" : ""} ${selectedRestaurantId === rest.id ? "bg-teal-50!" : ""}`}
      onClick={() => {
        openDrawer();
        setSelectedRestaurantId(rest.id);
      }}
    >
      <Table.Td>
        <Group gap={10}>
          <ThemeIcon color="gray.1" c={"gray.5"} size={"lg"}>
            <IconBuildingStore size={18} />
          </ThemeIcon>

          <Stack gap={0}>
            <Text size="sm" fw={600}>
              {rest.name}
            </Text>
            <Text size="xs" c={"gray"}>
              {rest.address}
            </Text>
          </Stack>
        </Group>
      </Table.Td>

      <Table.Td>
        {rest.admin === null ? (
          <Text c="red.8" size="sm">
            Не назначен
          </Text>
        ) : (
          <Stack gap={0}>
            <Text size="sm">
              {rest.admin.first_name} {rest.admin.last_name}
            </Text>
            <Text size="xs" c={"gray"}>
              {formatPhoneNumber(rest.admin.phone_number)}
            </Text>
          </Stack>
        )}
      </Table.Td>

      <Table.Td>
        <Text size="xs" c={"gray.7"}>
          {rest.start_time.slice(0, 5)}-{rest.end_time.slice(0, 5)}
        </Text>
      </Table.Td>

      <Table.Td>
        {rest.is_active ? (
          <Badge
            color="gray.3"
            c={"dark"}
            variant="outline"
            leftSection={
              <div className="w-1.5 h-1.5 bg-[#40c057] rounded-full"></div>
            }
          >
            <Text fw={500} tt={"capitalize"} size="xs">
              Активен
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
              Неактивен
            </Text>
          </Badge>
        )}
      </Table.Td>
    </Table.Tr>
  ));

  const { fromItemsIndex, toItemsIndex, TotalPages } = calculatePageItems(
    page,
    restaurants?.count ?? 0,
    restaurants?.results.length ?? 0,
    10
  );

  return (
    <Stack gap={"lg"}>
      <Group align="flex-end" justify="space-between">
        <Stack gap={0}>
          <Text size="xl" fw={600}>
            Рестораны
          </Text>
          <Text c={"gray"} size="sm">
            Все рестораны платформы · данные каждого изолированы
          </Text>
        </Stack>

        <CreateRestaurantButton />
      </Group>

      {isStatsLoading ? <SkeletonLoading /> : (
        <Stack>
          <Grid>
            <Grid.Col span={{ base: 12, xs: 6, sm: 4 }}>
              <Card withBorder h="100%">
                <Stack gap={8}>
                  <Group gap={10}>
                    <IconBuildingStore size={16} />
                    <Text size="xs" c={"gray"} fw={500}>
                      Всего ресторанов
                    </Text>
                  </Group>
                  <Title fw={600}>{stats?.total}</Title>
                </Stack>
              </Card>
            </Grid.Col>

            <Grid.Col span={{ base: 12, xs: 6, sm: 4 }}>
              <Card withBorder h={"100%"}>
                <Stack gap={8}>
                  <Group gap={10}>
                    <IconCircleCheck size={16} color="teal" />
                    <Text size="xs" c={"gray"} fw={500}>
                      Активные
                    </Text>
                  </Group>
                  <Title c="teal" fw={600}>
                    {stats?.active}
                  </Title>
                </Stack>
              </Card>
            </Grid.Col>

            <Grid.Col span={{ base: 12, xs: 6, sm: 4 }}>
              <Card withBorder h={"100%"}>
                <Stack gap={8}>
                  <Group gap={10}>
                    <IconPlayerPause size={16} />
                    <Text size="xs" c={"gray"} fw={500}>
                      Неактивные
                    </Text>
                  </Group>
                  <Title c={"gray"} fw={600}>
                    {stats?.inactive}
                  </Title>
                </Stack>
              </Card>
            </Grid.Col>
          </Grid>

          <Stack>
            <Group justify="space-between">
              <TextInput
                placeholder="Название или адрес"
                w={300}
                leftSection={<IconSearch size={16} />}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                  closeDrawer();
                  setSelectedRestaurantId(null);
                }}
              />

              <Tabs
                color="white"
                bg={"gray.1"}
                p={4}
                bdrs={"sm"}
                variant="pills"
                value={activeTab}
                onChange={(tab) => {
                  if (tab) {
                    setActiveTab(tab as RestaurantTabs);
                    setPage(1);
                    closeDrawer();
                    setSelectedRestaurantId(null);
                  }
                }}
              >
                <Tabs.List>
                  <Tabs.Tab value="all" fw={500} c="dark" px="xs">
                    Все
                  </Tabs.Tab>

                  <Tabs.Tab value="active" fw={500} c="dark" px="xs">
                    Активные
                  </Tabs.Tab>

                  <Tabs.Tab value="inactive" fw={500} c="dark" px="xs">
                    Неактивные
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs>
            </Group>

            <Grid>
              <Grid.Col span={{ base: 12, lg: 8.5 }}>
                <InfoTable
                  headerRowsArray={RestaurantsTableHeaderData}
                  bodyRows={bodyRows}
                  fromItems={fromItemsIndex}
                  toItems={toItemsIndex}
                  totalItems={restaurants?.count ?? 0}
                  currentPage={page}
                  totalPages={TotalPages}
                  onPageChange={(newPage) => {
                    setPage(newPage);
                    closeDrawer();
                    setSelectedRestaurantId(null);
                  }}
                  isContentLoading={isRestaurantsPending}
                  emptyStateIcon={<IconBuildingStore color="gray" size={20} />}
                  emptyStateText="Ничего не найдено"
                />
              </Grid.Col>

              <Grid.Col span={{ base: 12, lg: 3.5 }}>
                <DetailDrawer
                  EmptyStateIcon={IconBuildingStore}
                  emptyStateText="Выберите ресторан, чтобы увидеть детали и администратора"
                  isDrawerOpen={drawerOpened}
                  drawerTitle="Ресторан"
                  onDrawerClose={() => {
                    closeDrawer();
                    setSelectedRestaurantId(null);
                  }}
                  content={selectedRestaurant && (
                    <Stack gap={0}>
                      <Stack
                        p="xs"
                        gap={10}
                        style={{ borderBottom: "1px solid #efefef" }}
                      >
                        <Group justify="space-between">
                          <ThemeIcon
                            size="xl"
                            bg="gray.1"
                            variant="transparent"
                            c="gray.5"
                          >
                            <IconBuildingStore size={20} />
                          </ThemeIcon>

                          {isLgScreen && (
                            <ActionIcon
                              variant="transparent"
                              c="gray"
                              size="lg"
                              className="hover:bg-gray-100!"
                              onClick={() => {
                                closeDrawer();
                                setSelectedRestaurantId(null);
                              }}
                            >
                              <IconX size={16} />
                            </ActionIcon>
                          )}
                        </Group>

                        <Stack gap={0}>
                          <Group gap={10}>
                            <Text size="lg" c="dark" fw={600}>
                              {selectedRestaurant.name}
                            </Text>

                            {selectedRestaurant.is_active ? (
                              <Badge
                                color="gray.3"
                                size="lg"
                                c="dark"
                                variant="outline"
                                leftSection={
                                  <div className="w-1.5 h-1.5 bg-[#40c057] rounded-full"></div>
                                }
                              >
                                <Text fw={500} tt="capitalize" size="xs">
                                  Активен
                                </Text>
                              </Badge>
                            ) : (
                              <Badge
                                color="gray.3"
                                size="lg"
                                c="dark"
                                variant="outline"
                                leftSection={
                                  <div className="w-1.5 h-1.5 bg-[#adb5bd] rounded-full"></div>
                                }
                              >
                                <Text fw={500} tt="capitalize" size="xs">
                                  Неактивен
                                </Text>
                              </Badge>
                            )}
                          </Group>

                          <Text size="xs" c="gray">
                            {selectedRestaurant.address}
                          </Text>
                        </Stack>
                      </Stack>

                      <Group
                        p="xs"
                        style={{ borderBottom: "1px solid #efefef" }}
                        gap="lg"
                      >
                        <Stack gap={0}>
                          <Text size="xs" c="gray">
                            Телефон
                          </Text>
                          <Text size="xs" fw={500} c="dark">
                            {formatPhoneNumber(selectedRestaurant.phone)}
                          </Text>
                        </Stack>

                        <Stack gap={0}>
                          <Text size="xs" c="gray">
                            Час работы
                          </Text>
                          <Text size="xs" fw={500} c="dark">
                            {selectedRestaurant.start_time.slice(0, 5)} -{" "}
                            {selectedRestaurant.end_time.slice(0, 5)}
                          </Text>
                        </Stack>
                      </Group>

                      {selectedRestaurant.admin ? (
                        <Group
                          p="xs"
                          gap={12}
                          style={{ borderBottom: "1px solid #efefef" }}
                        >
                          <Avatar variant="light" color="teal.1">
                            <Text fw={600} size="sm">
                              {selectedRestaurant.admin.first_name.charAt(0).toUpperCase()}
                              {selectedRestaurant.admin.last_name.charAt(0).toUpperCase()}
                            </Text>
                          </Avatar>

                          <Stack gap={0}>
                            <Text size="xs" fw={600} c={"dark"}>
                              {selectedRestaurant.admin.first_name}{" "}
                              {selectedRestaurant.admin.last_name}
                            </Text>
                            <Text size="xs" c={"gray"}>
                              {formatPhoneNumber(selectedRestaurant.admin.phone_number)}
                            </Text>
                          </Stack>
                        </Group>
                      ) : (
                        <Group p="xs" gap={12}>
                          <Avatar
                            variant="transparent"
                            color="red"
                            style={{
                              borderWidth: "1px",
                              borderStyle: "dashed",
                              borderColor: "#ffa8a8",
                            }}
                          >
                            <IconUserExclamation size={15} />
                          </Avatar>

                          <Stack gap={0}>
                            <Text size="xs" fw={600} c="red.8">
                              Админ не назначен
                            </Text>
                            <Text size="xs" c="gray">
                              Назначьте его в разделе «Администраторы»
                            </Text>
                          </Stack>
                        </Group>
                      )}
                    </Stack>
                  )}
                  actions={selectedRestaurant && (
                    <Stack p="xs" gap="xs">
                      <UpdateRestaurantButton oldData={selectedRestaurant} />
                      
                      <ToggleActiveRestaurantButton
                        restaurantName={selectedRestaurant.name}
                        restaurantId={selectedRestaurant.id}
                        isActive={selectedRestaurant.is_active}
                        onSave={() => {
                          closeDrawer();
                          setSelectedRestaurantId(null);
                        }}
                      />
                      
                      <DeleteRestaurantButton
                        restaurant={selectedRestaurant}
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
        </Stack>
      )}
    </Stack>
  );
};
