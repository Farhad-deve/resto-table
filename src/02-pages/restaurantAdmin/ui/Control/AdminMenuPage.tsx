import { IconSearch, IconSoup, IconToolsKitchen2 } from "@tabler/icons-react";
import { SkeletonLoading } from "@/03-widgets/SkeletonLoading";
import {
  CreateMenuCategoryButton,
  CreateMenuDishButton,
  DeleteMenuCategoryButton,
  DeleteMenuDishButton,
  UpdateMenuCategoryButton,
  UpdateMenuDishButton,
} from "@/04-features/menu";
import { DishCard, getDishStatus, useMenu, useToggleAvailability, type MenuDishesStatus } from "@/05-entities/menu";
import { useMyRestaurantId } from "@/05-entities/user";
import {
  Badge,
  Card,
  Divider,
  Grid,
  Group,
  ScrollArea,
  Stack,
  Tabs,
  Text,
  TextInput,
  UnstyledButton,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

import { useMemo, useState } from "react";
import { toast } from "react-toastify";

export const AdminMenuPage = () => {
  const restId = useMyRestaurantId();
  const { data: menu, isPending: isMenuPending } = useMenu(restId);
  const { mutate: toggleAvailability, isPending: isTogglePending } = useToggleAvailability();
  const isLgScreen = useMediaQuery("(min-width: 1200px)");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [activeDishStatus, setActiveDishStatus] = useState<MenuDishesStatus>("all");

  const allDishes = menu?.flatMap((category) => category.dishes) ?? [];
  const allDishesCount = allDishes.length;
  const stopListCount = allDishes?.filter((dish) => !dish.is_available).length;

  const sortedCategories = menu?.toSorted(
    (a, b) => Number(a.order_index) - Number(b.order_index),
  );
  const firstSortedCategory = sortedCategories?.[0];
  const currentTab =
    selectedCategoryId ??
    (firstSortedCategory ? String(firstSortedCategory.id) : null);
  
  const selectedCategory = menu?.find(
    (category) => String(category.id) === currentTab,
  );

  const filteredDishes = useMemo(() => {
    return selectedCategory?.dishes.filter((dish) => {
      const tabOk =
        activeDishStatus === "all" ||
        getDishStatus(dish) === activeDishStatus

      const query = search.trim().toLowerCase();
      const dishName = dish.name.toLowerCase();

      const searchOk = !query || dishName.includes(query);
      return tabOk && searchOk;
    })
  }, [selectedCategory, activeDishStatus, search]) ?? [];

  const orderIndexes = sortedCategories?.map((c) => Number(c.order_index)) ?? [];
  const nextOrderIndex = orderIndexes.length === 0 ? "1" : String(Math.max(...orderIndexes) + 1);

  return isMenuPending ? (
    <SkeletonLoading />
  ) : (
    <Stack gap="lg">
      <Group justify="space-between" align="flex-end">
        <Stack gap={0}>
          <Text size="xl" fw={600}>
            Меню
          </Text>
          <Text size="sm" c="gray">
            {allDishesCount} блюд · в стоп-листе {stopListCount}
          </Text>
        </Stack>

        {selectedCategory && (
          <CreateMenuDishButton categoryId={selectedCategory.id} />
        )}
      </Group>

      {menu && menu?.length > 0 ? (
        <Grid>
          <Grid.Col span={{ base: 12, lg: 3 }}>
            {isLgScreen ? (
              <Card withBorder p={0}>
                <Group justify="space-between" p="xs">
                  <Text fw={600} ml="xs" size="sm">
                    Категории
                  </Text>

                  <CreateMenuCategoryButton
                    nextOrderIndex={nextOrderIndex}
                    iconButton
                  />
                </Group>

                <Divider />

                <ScrollArea.Autosize mah={520} scrollbars="y" scrollbarSize={5}>
                  <Tabs
                    p="xs"
                    orientation="vertical"
                    variant="pills"
                    value={currentTab}
                    color="gray.1"
                    bg="white"
                    onChange={(tab) => {
                      if (tab) {
                        setSelectedCategoryId(tab);
                      }
                    }}
                  >
                    <Tabs.List w="100%">
                      {sortedCategories?.map((category) => (
                        <Tabs.Tab
                          key={category.id}
                          value={String(category.id)}
                          p="xs"
                        >
                          <Group justify="space-between">
                            <Text
                              size="sm"
                              c="dark"
                              fw={
                                currentTab === String(category.id) ? 600 : 500
                              }
                            >
                              {category.name}
                            </Text>

                            <Badge
                              color={
                                currentTab === String(category.id)
                                  ? "white"
                                  : "gray.1"
                              }
                              c="gray"
                              fw={500}
                            >
                              {category.dishes.length}
                            </Badge>
                          </Group>
                        </Tabs.Tab>
                      ))}
                    </Tabs.List>
                  </Tabs>
                </ScrollArea.Autosize>
              </Card>
            ) : (
              <Group gap="xs" align="flex-start">
                <ScrollArea scrollbars="x" pb="xs">
                  <Group wrap="nowrap" gap={5}>
                    {sortedCategories?.map((category) => {
                      const eachCategoryId = String(category.id);
                      return (
                        <UnstyledButton
                          key={category.id}
                          onClick={() => setSelectedCategoryId(String(category.id))}
                          p="xs"
                          bdrs="lg"
                          className={`border! border-gray-200! ${currentTab === eachCategoryId ? "bg-gray-100!" : "bg-white!"}`}
                        >
                          <Group
                            wrap="nowrap"
                            justify="space-between"
                            gap="xs"
                            align="center"
                          >
                            <Text
                              size="xs"
                              c="dark"
                              fw={
                                currentTab === String(category.id) ? 600 : 500
                              }
                              className="text-nowrap!"
                            >
                              {category.name}
                            </Text>

                            <Text size="xs" c="gray">
                              {category.dishes.length}
                            </Text>
                          </Group>
                        </UnstyledButton>
                      );
                    })}
                  </Group>
                </ScrollArea>

                <Group flex={1}>
                  <CreateMenuCategoryButton forTabsButton nextOrderIndex={nextOrderIndex} />
                </Group>
              </Group>
            )}
          </Grid.Col>

          <Grid.Col span={{ base: 12, lg: 9 }}>
            {selectedCategory && (
              <Stack>
                <Group justify="space-between">
                  <TextInput
                    placeholder="Найти блюдо в категории"
                    w={300}
                    value={search}
                    leftSection={<IconSearch size={16} />}
                    onChange={(e) => {
                      setSearch(e.target.value);
                    }}
                  />

                  <Tabs
                    color="white"
                    bg="gray.1"
                    p={4}
                    bdrs="sm"
                    variant="pills"
                    value={activeDishStatus}
                    onChange={(tab) => {
                      if (tab) {
                        setActiveDishStatus(tab as MenuDishesStatus);
                      }
                    }}
                  >
                    <Tabs.List>
                      <Tabs.Tab value="all" fw={500} c={"dark"} px={"xs"}>
                        Все
                      </Tabs.Tab>

                      <Tabs.Tab value="on-sale" fw={500} c={"dark"} px={"xs"}>
                        В продаже
                      </Tabs.Tab>

                      <Tabs.Tab
                        value="stopList"
                        fw={500}
                        c={"dark"}
                        px={"xs"}
                      >
                        Стоп-лист
                      </Tabs.Tab>
                    </Tabs.List>
                  </Tabs>
                </Group>

                <Group justify="space-between">
                  <Group gap="xs">
                    <Text fw={600} size="lg">
                      {selectedCategory.name}
                    </Text>

                    <Text fw={500} c="gray" size="sm">
                      {filteredDishes.length} блюд
                    </Text>
                  </Group>

                  <Group gap="sm">
                    <UpdateMenuCategoryButton oldData={selectedCategory} nextOrderIndex={nextOrderIndex} />

                    <DeleteMenuCategoryButton
                      afterDelete={() =>
                        setSelectedCategoryId(String(firstSortedCategory?.id))
                      }
                      menuCategory={selectedCategory}
                    />
                  </Group>
                </Group>

                {filteredDishes.length > 0 ? (
                  <Grid gap="sm">
                    {filteredDishes.map((d) => (
                      <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                        <DishCard
                          deleteMenuDishButton={<DeleteMenuDishButton menuDish={d} />}
                          updateMenuDishButton={<UpdateMenuDishButton dish={d} />}
                          dish={d}
                          isSwitchDisabled={isTogglePending}
                          onSwitchChange={() => {
                            toggleAvailability({ dishId: d.id, data: { is_available: !d.is_available }}, {
                              onSuccess: () => {
                                if (d.is_available) {
                                  toast.success(`${d.name} в стоп-листе`);
                                } else {
                                  toast.success(`${d.name} снова в продаже`);
                                }
                              }
                            })
                          }}
                        />
                      </Grid.Col>
                    ))}
                  </Grid>
                ) : (
                  <Card withBorder h={200}>
                    <Stack h="100%" gap={10} align="center" justify="center">
                      <IconSoup size={24} color="gray" />
                      <Text fw={500} size="sm">
                        {
                          selectedCategory.dishes.length === 0
                            ? "В категории пока нет блюд"
                            : filteredDishes.length === 0
                            ? "В этой категории таких блюд нет"
                            : "Нет блюд"
                        }
                      </Text>

                      <CreateMenuDishButton categoryId={selectedCategory.id} />
                    </Stack>
                  </Card>
                )}
              </Stack>
            )}
          </Grid.Col> 
        </Grid>
      ) : (
        <Card h={200}>
          <Stack h="100%" gap={10} align="center" justify="center">
            <IconToolsKitchen2 size={24} color="gray" />
            <Text fw={600}>
              Меню пока пустое
            </Text>
            <Text ta="center" size="sm" c="gray">
              Начните с категории (например, «Вторые блюда»), затем добавьте блюда.
            </Text>

            <CreateMenuCategoryButton nextOrderIndex={nextOrderIndex} />
          </Stack>
        </Card>
      )}
    </Stack>
  );
};
