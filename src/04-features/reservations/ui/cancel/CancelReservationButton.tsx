import { IconX } from "@tabler/icons-react";
import {
  useSetReservationStatus,
  type Reservation,
} from "@/05-entities/reservations";
import { ConfirmModal } from "@/06-shared/ui";
import { getGivenDate } from "@/06-shared/utils";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { toast } from "react-toastify";

interface CancelReservationButtonProps {
  reservation: Reservation;
  afterCancel: () => void;
}

export const CancelReservationButton = ({
  reservation,
  afterCancel,
}: CancelReservationButtonProps) => {
  const [confirmOpened, { open: openConfirm, close: closeConfirm }] =
    useDisclosure();
  const { mutate: cancelReservation, isPending: isCancelPending } =
    useSetReservationStatus();

  return (
    <>
      {(reservation.status === "confirmed" || reservation.status === "pending") && (
        <Button
          variant="outline"
          loading={isCancelPending}
          color="red"
          leftSection={<IconX size={18} />}
          onClick={openConfirm}
        >
          Отменить бронь
        </Button>
      )}

      <ConfirmModal
        opened={confirmOpened}
        closeModal={closeConfirm}
        confirmButtonLabel="Отменить бронь"
        title="Отменить бронь?"
        description={`
          ${reservation.client.first_name} ${reservation.client.last_name} · 
          ${getGivenDate(reservation.reservation_date)}, 
          ${reservation.reservation_time.slice(0, 5)} · стол ${reservation.table.number}. 
          Гость увидит статус «Отменена».  
        `}
        isConfirmLoading={isCancelPending}
        onConfirm={() => {
          cancelReservation({ id: reservation.id, data: "cancelled" }, {
            onSuccess: () => {
              afterCancel();
              toast.success("Бронь отменена")
            }
          })
        }}
      />
    </>
  );
};
