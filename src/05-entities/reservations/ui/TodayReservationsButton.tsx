import { BottomDrawer } from "@/06-shared/ui";
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Group,
  Indicator,
  Loader,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconCalendarEvent } from "@tabler/icons-react";
import { useReservations } from "../model/hooks";
import { getTodayDate } from "@/06-shared/utils";
import { hasReservationEnded } from "../utils/hasReservationEnded";

interface TodayReservationsButtonProps {
  iconButton?: boolean;
}

export const TodayReservationsButton = ({
  iconButton,
}: TodayReservationsButtonProps) => {
  const { data: todayReservations, isPending: isTodayReservationsPending } = useReservations({ date: getTodayDate() });
  const [drawerOpened, { open: openDrawer, close: closeDrawer }] = useDisclosure();

  const filteredReservations = todayReservations?.results.filter((res) => {
    if (res.status === "confirmed") return true;
    if (res.status === "pending") return !hasReservationEnded(res);
    return false
  });

  return (
    <>
      {iconButton ? (
        <Box className="relative!">
          <ActionIcon
            variant="outline"
            bdrs="sm"
            color="#dee2e6"
            c="dark"
            size="lg"
            aria-label="Брони сегодня"
            onClick={openDrawer}
          >
            <IconCalendarEvent size={18} />
          </ActionIcon>
          {(filteredReservations?.length ?? 0) > 0 && (
            <Indicator
              color="#7950f2"
              className="absolute! top-[0.2rem] right-[0.3rem]"
            />
          )}
        </Box>
      ) : (
        <Button
          onClick={openDrawer}
          variant="outline"
          bdrs="sm"
          color="#dee2e6"
          c="dark"
          px="sm"
        >
          <Group gap={7} align="center">
            <IconCalendarEvent size={18} />
            <Text size="sm" fw={500}>
              Брони сегодня
            </Text>
            {(filteredReservations?.length ?? 0) > 0 && (
              <Badge color="#7950f2" c="#fff" size="xs" fw={600}>
                {filteredReservations?.length}
              </Badge>
            )}
          </Group>
        </Button>
      )}

      <BottomDrawer
        drawerOpened={drawerOpened}
        onDrawerClose={closeDrawer}
        content={
          <Stack>
            <Title>Брони сегодня</Title>

            {isTodayReservationsPending ? (
              <Loader />
            ) : (
              <>
                {filteredReservations?.length === 0 ? (
                  <Text c="gray" size="sm">
                    Активных броней на сегодня нет
                  </Text>
                ) : (
                  filteredReservations?.map((res) => (
                    <Group
                      key={res.id}
                      className="border-b! border-b-gray-100!"
                      py="sm"
                      justify="space-between"
                    >
                      <Group>
                        <Text fw={600}>{res.reservation_time.slice(0, 5)}</Text>

                        <Stack gap={0}>
                          <Text size="sm" fw={600}>
                            Стол {res.table.number} · {res.guests_count} гост.
                          </Text>
                          <Text c="gray" size="xs">
                            {res.client.first_name} {res.client.last_name}
                          </Text>
                        </Stack>
                      </Group>

                      {res.status === "pending" ? (
                        <Badge tt="capitalize" color="#fff9db" c="#e67700">
                          Ожидает
                        </Badge>
                      ) : (
                        res.status === "confirmed" && (
                          <Badge tt="capitalize" color="#ebfbee" c="#2b8a3e">
                            Подтверждена
                          </Badge>
                        )
                      )}
                    </Group>
                  ))
                )}
              </>
            )}
          </Stack>
        }
      />
    </>
  );
};
