import { useMenu } from "@/05-entities/menu";
import { useMyRestaurantId } from "@/05-entities/user";
import { Badge, Group, ScrollArea, Skeleton, Stack, Tabs, Text } from "@mantine/core";
import { useState } from "react";

export const OrderNavbar = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const restId = useMyRestaurantId();
  const { data: menu, isPending: isMenuPending } = useMenu(restId);

  const sortedCategories = menu?.toSorted(
    (a, b) => Number(a.order_index) - Number(b.order_index),
  );
  const firstSortedCategory = sortedCategories?.[0];

  const currentTab =
    selectedCategoryId ??
    (firstSortedCategory ? String(firstSortedCategory.id) : null);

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
        <ScrollArea.Autosize mah={600} scrollbars="y" scrollbarSize={5}>
          <Tabs
            px="xs"
            orientation="vertical"
            variant="pills"
            value={currentTab}
            color="teal.8"
            onChange={(tab) => {
              if (tab) {
                setSelectedCategoryId(tab);
              }
            }}
          >
            <Tabs.List w="100%">
              {sortedCategories?.map((category) => (
                <Tabs.Tab key={category.id} value={String(category.id)}>
                  <Group justify="space-between">
                    <Text
                      size="sm"
                      fw={currentTab === String(category.id) ? 600 : 500}
                    >
                      {category.name}
                    </Text>

                    <Badge
                      color={currentTab === String(category.id) ? "#ffffff40" : "gray.1"}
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
