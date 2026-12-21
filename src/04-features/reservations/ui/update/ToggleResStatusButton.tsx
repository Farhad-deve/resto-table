import { IconCheck, IconCircleCheck } from "@tabler/icons-react";
import {
  useSetReservationStatus,
  type Reservation,
} from "@/05-entities/reservations";
import { Button } from "@mantine/core";

import { toast } from "react-toastify";

interface ToggleResStatusButtonProps {
  reservation: Reservation;
  afterToggle: () => void;
}

export const ToggleResStatusButton = ({
  reservation,
  afterToggle,
}: ToggleResStatusButtonProps) => {
  const { mutate: toggleStatus, isPending: isTogglePending } =
    useSetReservationStatus();

  return (
    <>
      {reservation.status === "pending" ? (
        <Button
          color="teal.7"
          leftSection={<IconCheck size={16} />}
          loading={isTogglePending}
          onClick={() => {
            toggleStatus(
              { id: reservation.id, data: "confirmed" },
              {
                onSuccess: () => {
                  afterToggle();
                  toast.success("Бронь подтверждена");
                },
              },
            );
          }}
        >
          Подтвердить
        </Button>
      ) : reservation.status === "confirmed" ? (
        <Button
          variant="outline"
          loading={isTogglePending}
          c="teal.9"
          bg="teal.1"
          leftSection={<IconCircleCheck size={16} />}
          onClick={() => {
            toggleStatus(
              { id: reservation.id, data: "completed" },
              {
                onSuccess: () => {
                  afterToggle();
                  toast.success("Бронь завершена");
                },
              },
            );
          }}
        >
          Гости пришли
        </Button>
      ) : (
        <></>
      )}
    </>
  );
};
