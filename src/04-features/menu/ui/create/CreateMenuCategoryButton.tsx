import { IconPlus } from "@tabler/icons-react";
import { useCreateMenuCategory } from "@/05-entities/menu";
import { useMyRestaurantId } from "@/05-entities/user";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { ActionIcon, Button, Group } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { CreateMenuCategoryForm } from "./CreateMenuCategoryForm";
import { getErrorMessage } from "@/06-shared/utils";
import { toast } from "react-toastify";

interface CreateMenuCategoryButtonProps {
  iconButton?: boolean;
  forTabsButton?: boolean;
  nextOrderIndex: string;
}

export const CreateMenuCategoryButton = ({
  iconButton,
  nextOrderIndex,
  forTabsButton
}: CreateMenuCategoryButtonProps) => {
  const [
    createModalOpened,
    { open: openCreateModal, close: closeCreateModal },
  ] = useDisclosure();
  const restId = useMyRestaurantId();
  const {
    mutate: createMenuCategory,
    isPending: isCreatePending,
    isError: isCreateError,
    error: createError,
    reset: resetCreate,
  } = useCreateMenuCategory(restId);

  function handleClose() {
    closeCreateModal();
    resetCreate();
  };

  return (
    <>
      {iconButton ? (
        <ActionIcon onClick={openCreateModal} variant="subtle" color="gray.5">
          <IconPlus size={18} color="gray" />
        </ActionIcon>
      ) : forTabsButton ? (
        <Button
          onClick={openCreateModal}
          bg="transparent"
          c="teal.8"
          bdrs="lg"
          size="sm"
          className="border-gray-300! border-dashed!"
        >
          <Group wrap="nowrap" gap={2} align="center" justify="center">
            <IconPlus size={16} />
            Категория
          </Group>
        </Button>
      ) : (
        <Button
          onClick={openCreateModal}
          size="sm"
          leftSection={<IconPlus size={16} />}
          color="teal.8"
        >
          Добавить категорию
        </Button>
      )}

      <ChangeModal
        title="Новая категория"
        closeModal={handleClose}
        opened={createModalOpened}
        content={
          <CreateMenuCategoryForm
            nextOrderIndex={nextOrderIndex}
            errorMessage={isCreateError ? getErrorMessage(createError) : ""}
            children={
              <ModalFooter
                submitLabel="Добавить"
                cancelLabel="Отмена"
                isSubmitPending={isCreatePending}
                onClose={handleClose}
              />
            }
            onFormSubmit={(data) => {
              const body = { ...data, order_index: data.order_index || nextOrderIndex}
              createMenuCategory(body, {
                onSuccess: () => {
                  handleClose();
                  toast.success("Категория добавлена");
                },
              });
            }}
          />
        }
        isChangeLoading={isCreatePending}
      />
    </>
  );
};
