import { IconPencil } from "@tabler/icons-react";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { UpdateAdminForm } from "./UpdateAdminForm";
import { useUpdateAdmin, type RestaurantAdmin } from "@/05-entities/admin";
import { getErrorMessage } from "@/06-shared/utils";
import { adminToFormValues } from "./utils/adminToFormValues";
import { toast } from "react-toastify";

interface UpdateAdminButtonProps {
  oldData: RestaurantAdmin;
}

export const UpdateAdminButton = ({ oldData }: UpdateAdminButtonProps) => {
  const [updateOpened, { open: updateOpen, close: updateClose }] = useDisclosure();
  const {
    mutate: updateAdmin,
    isPending: isUpdatePending,
    isError: isUpdateError,
    error: updateError,
    reset: resetUpdate
  } = useUpdateAdmin();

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
        loading={isUpdatePending}
        onClick={updateOpen}
      >
        <Text size="xs" fw={600}>
          Редактировать
        </Text>
      </Button>

      <ChangeModal
        title="Редактировать администратора"
        opened={updateOpened}
        closeModal={updateClose}
        content={
          <UpdateAdminForm
            errorMessage={isUpdateError ? getErrorMessage(updateError) : ""}
            defaultData={adminToFormValues(oldData)}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                submitLabel="Сохранить"
                onClose={handleClose}
                isSubmitPending={isUpdatePending}
              />
            }
            onFormSubmit={(data) => {
              updateAdmin(
                { id: oldData.id, data },
                {
                  onSuccess: () => {
                    updateClose();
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
