import { IconBan } from "@tabler/icons-react";
import {
  Badge,
  Card,
  Group,
  Stack,
  Switch,
  Text,
} from "@mantine/core";
import type { MenuDish } from "../model/types";

import { formatPrice } from "@/06-shared/utils";
import type { ReactNode } from "react";

interface DishCardProps {
  dish: MenuDish;
  deleteMenuDishButton: ReactNode;
  updateMenuDishButton: ReactNode;
  onSwitchChange: () => void;
  isSwitchDisabled: boolean;
}

export const DishCard = ({ dish, deleteMenuDishButton, updateMenuDishButton, isSwitchDisabled, onSwitchChange }: DishCardProps) => {
  return (
    <Card
      p={0}
      h={180}
      className={`border! ${dish.is_available ? "border-gray-200!" : "border-red-100! opacity-80!"}`}
    >
      <Stack gap={0} h="100%" justify="space-between">
        <Stack p="sm" gap="xs">
          <Group justify="space-between" align="flex-start">
            <Text fw={600}>{dish.name}</Text>

            {!dish.is_available && (
              <Badge
                leftSection={<IconBan size={10} color="red" />}
                tt="capitalize"
                size="xs"
                c="red"
                bg="#fff5f5"
              >
                Стоп
              </Badge>
            )}
          </Group>

          <Text
            lineClamp={2}
            c="gray"
            size="xs"
            title={dish.description ?? "Без описания"}
          >
            {dish.description ?? "Без описания"}
          </Text>
        </Stack>

        <Group
          flex={1}
          className="border-t! border-t-gray-200!"
          p="sm"
          justify="space-between"
        >
          <Text fw={500}>{formatPrice(Number(dish.price))} сум</Text>
          <Group gap="xs">
            <Text size="xs" fw={500} c={dish.is_available ? "teal.8" : "red.8"}>
              {dish.is_available ? "В продаже" : "Стоп-лист"}
            </Text>
            <Switch disabled={isSwitchDisabled} checked={dish.is_available} withThumbIndicator={false} onChange={onSwitchChange} />
          </Group>
        </Group>

        <Group className="border-t! border-t-gray-200!" gap={0}>
          {updateMenuDishButton}

          {deleteMenuDishButton}
        </Group>
      </Stack>
    </Card>
  );
};
