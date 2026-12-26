import {
  getSelectedMenuCategory,
  sortMenuCategories,
  useMenu,
} from "@/05-entities/menu";
import { useMyRestaurantId } from "@/05-entities/user";
import {
  Badge,
  Group,
  ScrollArea,
  Skeleton,
  Stack,
  Tabs,
  Text,
} from "@mantine/core";
import { useSearchParams } from "react-router";

export const OrderNavbar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const restId = useMyRestaurantId();
  const { data: menu, isPending: isMenuPending } = useMenu(restId);

  const sortedCategories = sortMenuCategories(menu);
  const selectedCategory = getSelectedMenuCategory(
    sortedCategories,
    searchParams.get("category"),
  );
  const currentTab = selectedCategory ? String(selectedCategory.id) : null;

  return (
    <Stack>
      <Text px="md" pt="md" size="xs" c="gray" fw={500} lts={2}>
        КАТЕГОРИИ
      </Text>

      {isMenuPending ? (
        <Stack p="xs">
          <Skeleton w="100%" h={35} />
          <Skeleton w="100%" h={35} />
          <Skeleton w="100%" h={35} />
          <Skeleton w="100%" h={35} />
          <Skeleton w="100%" h={35} />
          <Skeleton w="100%" h={35} />
        </Stack>
      ) : (
        <ScrollArea.Autosize mah={500} scrollbars="y" scrollbarSize={5}>
          <Tabs
            px="xs"
            orientation="vertical"
            variant="pills"
            value={currentTab}
            color="teal.8"
            onChange={(tab) => {
              if (!tab) return;

              setSearchParams((prev) => {
                const next = new URLSearchParams(prev);
                next.set("category", tab);
                return next;
              });
            }}
          >
            <Tabs.List w="100%">
              {sortedCategories.map((category) => (
                <Tabs.Tab key={category.id} value={String(category.id)}>
                  <Group justify="space-between">
                    <Text
                      size="sm"
                      fw={currentTab === String(category.id) ? 600 : 500}
                    >
                      {category.name}
                    </Text>

                    <Badge
                      color={
                        currentTab === String(category.id) ? "#ffffff40" : "gray.1"
                      }
                      c={currentTab === String(category.id) ? "white" : "gray"}
                      fw={600}
                    >
                      {category.dishes.length}
                    </Badge>
                  </Group>
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs>
        </ScrollArea.Autosize>
      )}
    </Stack>
  );
};
