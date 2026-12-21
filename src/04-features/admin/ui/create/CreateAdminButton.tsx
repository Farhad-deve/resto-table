import { IconPlus } from "@tabler/icons-react";
import { ChangeModal, ModalFooter} from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { CreateAdminForm } from "./CreateAdminForm";

import { useDisclosure } from "@mantine/hooks";
import { useCreateAdmin } from "@/05-entities/admin";
import { getErrorMessage } from "@/06-shared/utils";
import { useRestaurants } from "@/05-entities/restaurant";
import { toast } from "react-toastify";

export const CreateAdminButton = () => {
  const [
    changeModalOpened,
    { open: openChangeModal, close: closeChangeModal },
  ] = useDisclosure();
  const {
    mutate: createAdmin,
    isPending: isCreatePending,
    isError: isCreateError,
    error: createError,
    reset: resetCreate,
  } = useCreateAdmin();
  const { data: restaurants } = useRestaurants();
  const restaurantsWithoutAdmin = restaurants?.results.filter((r) => !r.admin);

  function handleClose() {
    closeChangeModal();
    resetCreate();
  };

  return (
    <>
      <Button onClick={openChangeModal} leftSection={<IconPlus size={18} />}>
        Новый администратор
      </Button>

      <ChangeModal
        title="Новый администратор"
        description="Он войдёт по телефону и паролю и сам настроит ресторан"
        opened={changeModalOpened}
        closeModal={handleClose}
        content={
          <CreateAdminForm
            errorMessage={isCreateError ? getErrorMessage(createError) : ""}
            children={
              <ModalFooter
                onClose={handleClose}
                cancelLabel="Отмена"
                submitLabel="Создать администратора"
                isSubmitPending={isCreatePending}
                isSubmitDisabled={restaurantsWithoutAdmin?.length === 0}
              />
            }
            onFormSubmit={(data) => {
              createAdmin(data, {
                onSuccess: () => {
                  handleClose();
                  toast.success("Администратор создан и назначен");
                },
              });
            }}
            restaurantsWithoutAdmin={restaurantsWithoutAdmin ?? []}
          />
        }
        isChangeLoading={isCreatePending}
      />
    </>
  );
};
