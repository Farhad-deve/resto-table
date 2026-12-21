import { IconPencil } from "@tabler/icons-react";
import { useUpdateMenuCategory, type MenuCategory } from "@/05-entities/menu";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { UpdateMenuCategoryForm } from "./UpdateMenuCategoryForm";
import { getErrorMessage } from "@/06-shared/utils";
import { toast } from "react-toastify";

interface UpdateMenuCategoryButtonProps {
  oldData: MenuCategory;
  nextOrderIndex: string;
}

export const UpdateMenuCategoryButton = ({
  oldData,  
}: UpdateMenuCategoryButtonProps) => {
  const [
    updateModalOpened,
    { open: openUpdateModal, close: closeUpdateModal },
  ] = useDisclosure();
  const {
    mutate: updateMenuCategory,
    isPending: isUpdatePending,
    isError: isUpdateError,
    error: updateError,
    reset: resetUpdate,
  } = useUpdateMenuCategory();

  function handleClose() {
    closeUpdateModal();
    resetUpdate();
  };

  return (
    <>
      <Button
        variant="outline"
        bg="white"
        color="gray.7"
        leftSection={<IconPencil size={14} />}
        size="xs"
        onClick={openUpdateModal}
        loading={isUpdatePending}
      >
        Изменить
      </Button>

      <ChangeModal
        title="Редактировать категорию"
        closeModal={handleClose}
        opened={updateModalOpened}
        content={
          <UpdateMenuCategoryForm
            errorMessage={isUpdateError ? getErrorMessage(updateError) : ""}
            defaultData={oldData}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                submitLabel="Сохранить"
                isSubmitPending={isUpdatePending}
                onClose={handleClose}
              />
            }
            onFormSubmit={(data) => {
              const body = { ...data, order_index: data.order_index || oldData.order_index }
              updateMenuCategory(
                { categoryId: oldData.id, data: body },
                {
                  onSuccess: () => {
                    handleClose();
                    toast.success("Категория обновлена");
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
