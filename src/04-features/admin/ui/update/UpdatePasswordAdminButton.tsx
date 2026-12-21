import { IconKey } from "@tabler/icons-react";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { UpdatePasswordAdminForm } from "./UpdatePasswordAdminForm";
import { useUpdatePasswordAdmin, type RestaurantAdmin } from "@/05-entities/admin";
import { getErrorMessage } from "@/06-shared/utils";
import { toast } from "react-toastify";
import { adminToFormValues } from "./utils/adminToFormValues";

interface UpdatePasswordAdminButtonProps {
  admin: RestaurantAdmin;
}

export const UpdatePasswordAdminButton = ({
  admin
}: UpdatePasswordAdminButtonProps) => {
  const {
    mutate: updatePassword,
    isPending: isUpdatePasswordPending,
    isError: isUpdatePasswordError,
    error: updatePasswordError,
    reset: resetUpdatePassword,
  } = useUpdatePasswordAdmin();
  const [
    updatePasswordOpened,
    { open: updatePasswordOpen, close: updatePasswordClose },
  ] = useDisclosure();

  function handleClose() {
    updatePasswordClose();
    resetUpdatePassword();
  };

  return (
    <>
      <Button
        leftSection={<IconKey size={14} />}
        variant="outline"
        color="gray"
        c="gray.7"
        size="xs"
        loading={isUpdatePasswordPending}
        onClick={updatePasswordOpen}
      >
        <Text size="xs" fw={600}>
          Сменить пароль
        </Text>
      </Button>

      <ChangeModal
        title="Новый пароль"
        description={`${admin.first_name} ${admin.last_name}`}
        opened={updatePasswordOpened}
        closeModal={handleClose}
        content={
          <UpdatePasswordAdminForm
            errorMessage={isUpdatePasswordError ? getErrorMessage(updatePasswordError) : ""}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                submitLabel="Сохранить"
                onClose={handleClose}
                isSubmitPending={isUpdatePasswordPending}
              />
            }
            onFormSubmit={(data) => {
              updatePassword(
                { data },
                {
                  onSuccess: () => {
                    handleClose();
                    toast.success("Пароль обновлён");
                  },
                },
              );
            }}
            oldData={adminToFormValues(admin)}
          />
        }
        isChangeLoading={isUpdatePasswordPending}
      />
    </>
  );
};
