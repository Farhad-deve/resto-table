import { IconPencil } from "@tabler/icons-react";
import { Button, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { UpdateRestaurantForm } from "./UpdateRestaurantForm";
import {
  useUpdateRestaurant,
  type RestaurantWithAdmin,
} from "@/05-entities/restaurant";
import { getErrorMessage } from "@/06-shared/utils";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { restaurantToFormValues } from "./utils/restaurantToFormValues";
import { toast } from "react-toastify";

interface UpdateRestaurantButtonProps {
  oldData: RestaurantWithAdmin;
}

export const UpdateRestaurantButton = ({
  oldData,
}: UpdateRestaurantButtonProps) => {
  const {
    mutate: updateRestaurant,
    isPending: isUpdatePending,
    isError: isUpdateError,
    error: updateError,
    reset: resetUpdate,
  } = useUpdateRestaurant();

  const [updateOpened, { open: updateOpen, close: updateClose }] = useDisclosure();

  function handleClose() {
    updateClose();
    resetUpdate();
  };

  return (
    <>
      <Button
        leftSection={<IconPencil size={14} />}
        variant="outline"
        c="gray.7"
        color="gray"
        size="xs"
        onClick={updateOpen}
        loading={isUpdatePending}
      >
        <Text size="xs" fw={600}>
          Редактировать
        </Text>
      </Button>

      <ChangeModal
        title="Редактировать ресторан"
        opened={updateOpened}
        closeModal={handleClose}
        content={
          <UpdateRestaurantForm
            errorMessage={isUpdateError ? getErrorMessage(updateError) : ""}
            defaultData={restaurantToFormValues(oldData)}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                submitLabel="Сохранить"
                isSubmitPending={isUpdatePending}
                onClose={handleClose}
              />
            }
            onFormSubmit={(data) => {
              updateRestaurant(
                { id: oldData.id, data },
                {
                  onSuccess: () => {
                    handleClose();
                    toast.success("Изменения сохранены");
                  },
                },
              );
            }}
          />
        }
        isChangeLoading={isUpdatePending}
      />
    </>
  );
};
