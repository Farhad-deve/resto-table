import {
  getSelectedMenuCategory,
  sortMenuCategories,
  useMenu,
} from "@/05-entities/menu";
import { useMyRestaurantId } from "@/05-entities/user";
import { formatPrice } from "@/06-shared/utils";
import { ActionIcon, Badge, Box, Card, Divider, Group, Skeleton, Stack, Text, TextInput } from "@mantine/core";
import { IconBan, IconPlus, IconSearch, IconSoup, IconToolsKitchen2, IconTrash } from "@tabler/icons-react";
import { useSearchParams } from "react-router";
import { useState } from "react";

export const WaiterOneTablePage = () => {
  const restId = useMyRestaurantId();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const { data: menu, isPending: isMenuPending } = useMenu(restId);

  const sortedCategories = sortMenuCategories(menu);
  const selectedCategory = getSelectedMenuCategory(
    sortedCategories, searchParams.get("category"),
  );
  const dishes = selectedCategory?.dishes ?? [];

  const query = search.trim().toLowerCase();
  const isSearching = query.length > 0;
  const allDishes = sortedCategories.flatMap((category) => category.dishes);
  const visibleDishes = (isSearching ? allDishes : dishes).filter((dish) =>
    dish.name.toLowerCase().includes(query),
  );
  const categoryNameById = new Map(
    sortedCategories.map((category) => [category.id, category.name]),
  );

  if (isMenuPending) {
    return (
      <Box className="grid! grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-(--mantine-spacing-md)">
        {Array.from({ length: 8 }).map((_, index) => (
          <Skeleton key={index} bdrs="md" w="100%" h={140} />
        ))}
      </Box>
    );
  }

  return (
    <Stack maw={1400} mx="auto" gap="lg">
      <Group justify="space-between" align="flex-end">
        <Group gap={10} align="flex-end">
          <Text size="lg" fw={600}>
            {isSearching ? "Результаты поиска" : selectedCategory?.name ?? "Меню"}
          </Text>
          <Text size="sm" fw={500} c="gray">
            {visibleDishes.length} блюд
          </Text>
        </Group>

        <TextInput
          placeholder="Найти блюдо"
          w={300}
          value={search}
          leftSection={<IconSearch size={16} />}
          onChange={(e) => setSearch(e.currentTarget.value)}
        />
      </Group>

      {visibleDishes.length === 0 ? (
        <Stack
          w="100%"
          h={200}
          align="center"
          justify="center"
          gap={10}
          className="border! border-gray-400! border-dashed! rounded-lg"
        >
          {allDishes.length === 0 ? (
            <IconToolsKitchen2 size={28} color="gray" />
          ) : (
            <IconSoup size={28} color="gray" />
          )}
          {allDishes.length === 0 && (
            <Text fw={600} c="gray">Меню пустое</Text>
          )}
          <Text size="sm" c="gray">
            {allDishes.length === 0 ? "Администратор ещё не добавил блюда" : isSearching ? "Ничего не найдено" : "В этой категории блюд нет"}
          </Text>
        </Stack>
      ) : (
        <Box className="grid! grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-(--mantine-spacing-md)">
          {visibleDishes.map((dish) => (
            <Card key={dish.id} h="100%" p={0}
              className={`
                border border-gray-200! hover:border-gray-300! hover:cursor-pointer
                ${!dish.is_available ? "opacity-60! cursor-not-allowed!" : ""}
              `}
            >
              <Stack gap={0} py="sm">
                <Stack px="md" py="xs" gap={0}>
                  {isSearching && (
                    <Text size="xs" c="gray" tt="uppercase">
                      {categoryNameById.get(dish.category)}
                    </Text>
                  )}

                  <Text fw={600}>{dish.name}</Text>
                </Stack>

                <Divider color="gray.3" />

                {!dish.is_available ? (
                  <Group p="md">
                    <Badge c="#c92a2a" fw={500} color="#fff5f5" size="sm" leftSection={<IconBan size={10} />}>
                      <span className="capitalize">Стоп-<span className="lowercase!">лист</span></span>
                    </Badge>
                  </Group>
                ) : (
                  <Group wrap="nowrap" px="md" pt="sm" align="center" justify="space-between">
                    <Text size="sm" fw={600}>{formatPrice(Number(dish.price))} сум</Text>

                    <Group wrap="nowrap" gap={10} className="border rounded-lg border-gray-200">
                      <ActionIcon size="lg" variant="transparent" color="gray.4" className="hover:bg-gray-100! rounded-lg!">
                        <IconTrash size={18} color="red" />
                      </ActionIcon>

                      <Text fw={600}>1</Text>

                      <ActionIcon size="lg" variant="transparent" color="gray.4" className="hover:bg-gray-100! rounded-lg!">
                        <IconPlus size={18} color="black" />
                      </ActionIcon>
                    </Group>
                  </Group>
                )}
              </Stack>
            </Card>
          ))}
        </Box>
      )}
    </Stack>
  );
};
