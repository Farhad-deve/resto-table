import { IconBellRinging, IconUser } from "@tabler/icons-react";
import {
  Badge,
  Card,
  Group,
  Stack,
  Text,
  ThemeIcon,
  UnstyledButton,
} from "@mantine/core";
import type { Table } from "../model/types";

import { tableLook } from "../config/constants";
import { getTableDisplayState } from "../utils/getTableDisplayState";
import { formatTableSeatsName } from "../utils/formatTableSeatsName";

interface TableCardProps {
  table: Table;
  totalPrice?: string;
  waiterName?: string;
  orderItemsLength?: number;
  elapsedTime?: string;
  readyDishesNumber?: number;
  isReserved?: boolean;
  reservationTime?: string;
  guestsCount?: number;
  clientName?: string;
  isSelected?: boolean;
  isMyOrder?: boolean;
}

export const TableCard = ({
  table,
  totalPrice,
  waiterName,
  orderItemsLength,
  elapsedTime,
  readyDishesNumber,
  isReserved = false,
  reservationTime = "",
  clientName = "",
  guestsCount = 0,
  isSelected,
  isMyOrder
}: TableCardProps) => {
  const tableState = getTableDisplayState(table.status, isReserved);
  const look = tableLook[tableState];

  function renderTableCardLook() {
    switch (tableState) {
      case "free":
        return (
          <Text c="gray.5" size="xs" fw={500}>
            Можно посадить
          </Text>
        );
      case "occupied": {
        const occupiedParts = [
          waiterName,
          elapsedTime,
          orderItemsLength !== undefined ? `${orderItemsLength} поз.` : undefined,
        ].filter((part): part is string => Boolean(part));

        return (
          <Stack gap={0}>
            {totalPrice !== undefined && (
              <Text fw={600}>{totalPrice} сум</Text>
            )}
            {occupiedParts.length > 0 && (
              <Text fw={500} c="gray" size="xs">
                {occupiedParts.join(" • ")}
              </Text>
            )}
          </Stack>
        );
      }
      case "reserved":
        return (
          <Stack gap={0}>
            <Text fw={600}>
              {reservationTime}
            </Text>
            <Text c="gray" size="xs" fw={500}>
              {guestsCount} гост · {clientName}
            </Text>
          </Stack>
        );
    }
  }

  const showOtherWaiterOverlay = tableState === "occupied" && isMyOrder === false

  return (
    <UnstyledButton w="100%" h={130}>
      <Card
        p="sm"
        withBorder
        h="100%"
        className={`
          cursor-pointer transition-all outline-2! relative
          ${isSelected ? " outline-teal-700!" : "outline-transparent!"}
        `}
      >
        <Stack h="100%" justify="space-between">
          <Group justify="space-between" align="flex-start">
            <Group gap={10}>
              <ThemeIcon size="lg" p="lg" bdrs="md" color={look.bgColor}>
                <Text c={look.color} fw={600}>
                  {String(table.number).padStart(2, "0")}
                </Text>
              </ThemeIcon>

              <Stack gap={0}>
                <Text size="sm" fw={600} c={look.color}>
                  {look.statusName}
                </Text>
                <Text size="xs" c="gray">
                  {table.seats} {formatTableSeatsName(table.seats)}
                </Text>
              </Stack>
            </Group>

            {tableState === "occupied" && (readyDishesNumber ?? 0) > 0 && (
              <Badge
                color="green.1"
                c="teal.9"
                size="xs"
                leftSection={<IconBellRinging size={10} />}
              >
                {readyDishesNumber}
              </Badge>
            )}
          </Group>

          <Stack>{renderTableCardLook()}</Stack>
        </Stack>

        {showOtherWaiterOverlay && (
          <Stack gap="xs" className="absolute! justify-center! items-center! text-center! pointer-events-none! bg-black/40 w-full h-full inset-0 backdrop-blur-xs">
            <IconUser color="white" />
            <Stack gap={0}>
              <Text c="white" fw={600} size="sm">{waiterName}</Text>
              <Text c="white" fw={500} size="sm">обслуживает</Text>
            </Stack>
          </Stack>
        )}
      </Card>
    </UnstyledButton>
  );
};
