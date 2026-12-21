import { IconArrowUpFromArc } from "@tabler/icons-react";
import {
  formatStock,
  useIngredientStockOut,
  type Ingredient,
} from "@/05-entities/ingredients";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { StockOutForm } from "./StockOutForm";
import { getErrorMessage } from "@/06-shared/utils";
import { toast } from "react-toastify";

interface StockOutButtonProps {
  ingredient: Ingredient;
}

export const StockOutButton = ({ ingredient }: StockOutButtonProps) => {
  const [
    stockOutModalOpened,
    { open: openStockOutModal, close: closeStockOutModal },
  ] = useDisclosure();
  const {
    mutate: ingredientStockOut,
    isPending: isStockOutPending,
    isError: isStockOutError,
    error: stockOutError,
    reset: resetStockOut,
  } = useIngredientStockOut();

  function handleClose() {
    closeStockOutModal();
    resetStockOut();
  };

  return (
    <>
      <Button
        variant="outline"
        color="gray"
        c="gray.7"
        leftSection={<IconArrowUpFromArc size={16} />}
        onClick={openStockOutModal}
        loading={isStockOutPending}
      >
        Списание
      </Button>

      <ChangeModal
        title="Списание"
        description={`${ingredient.name} · сейчас 
          ${formatStock(ingredient.current_stock)} 
          ${ingredient.unit === "kg" ? "кг" : "л"}`}
        closeModal={handleClose}
        opened={stockOutModalOpened}
        content={
          <StockOutForm
            errorMessage={isStockOutError ? getErrorMessage(stockOutError) : ""}
            ingredient={ingredient}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                onClose={handleClose}
                submitLabel="Списать"
                isSubmitPending={isStockOutPending}
                isSubmitRedButton
              />
            }
            onFormSubmit={(data) => {
              ingredientStockOut(
                { id: ingredient.id, data: data },
                {
                  onSuccess: () => {
                    handleClose();
                    toast.success(
                      `Списано ${formatStock(data.quantity)} 
                      ${ingredient.unit === "kg" ? "кг" : "л"}, 
                      ${ingredient.name}`,
                    );
                  },
                },
              );
            }}
          />
        }
        isChangeLoading={isStockOutPending}
      />
    </>
  );
};
