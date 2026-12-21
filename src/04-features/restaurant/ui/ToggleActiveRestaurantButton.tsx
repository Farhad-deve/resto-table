import { IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react";
import { useUpdateRestaurant } from "@/05-entities/restaurant";
import { Button, Stack, Text } from "@mantine/core";

import { toast } from "react-toastify";

interface ToggleActiveRestaurantButtonProps {
  restaurantId: number;
  restaurantName: string;
  isActive: boolean;
  onSave: () => void;
}

const buttonLook = {
  false: {
    label: "Активировать",
    icon: IconPlayerPlay,
    color: "teal",
    hint: "Неактивный ресторан не доступен для бронирования",
  },
  true: {
    label: "Деактивировать",
    icon: IconPlayerPause,
    color: "red.8",
    hint: undefined,
  },
};

export const ToggleActiveRestaurantButton = ({
  restaurantId,
  restaurantName,
  isActive,
  onSave,
}: ToggleActiveRestaurantButtonProps) => {
  const { mutate: updateRestaurant, isPending: isUpdatePending } = useUpdateRestaurant();

  const CurrentButton = buttonLook[isActive ? "true" : "false"];

  return (
    <>
      <Stack gap={5}>
        <Button
          leftSection={<CurrentButton.icon size={14} />}
          variant="outline"
          c={CurrentButton.color}
          color={CurrentButton.color}
          size="xs"
          loading={isUpdatePending}
          onClick={() => {
            updateRestaurant(
              { id: restaurantId, data: { is_active: !isActive } },
              {
                onSuccess: () => {
                  onSave();
                  toast.success(
                    `«${restaurantName}» ${isActive ? "деактивирован" : "снова активен"}`,
                  );
                },
              },
            );
          }}
        >
          <Text size="xs" fw={600}>
            {CurrentButton.label}
          </Text>
        </Button>
        {CurrentButton.hint && (
          <Text ta={"center"} size="xs" c="gray">
            {CurrentButton.hint}
          </Text>
        )}
      </Stack>
    </>
  );
};
