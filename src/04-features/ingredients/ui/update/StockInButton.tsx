import { IconArrowDownToArc } from "@tabler/icons-react";
import {
  formatStock,
  useIngredientStockIn,
  type Ingredient,
} from "@/05-entities/ingredients";
import { ChangeModal, ModalFooter } from "@/06-shared/ui";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { StockInForm } from "./StockInForm";
import { getErrorMessage } from "@/06-shared/utils";
import { toast } from "react-toastify";

interface StockInButtonProps {
  ingredient: Ingredient;
}

export const StockInButton = ({ ingredient }: StockInButtonProps) => {
  const [
    stockInModalOpened,
    { open: openStockInModal, close: closeStockInModal },
  ] = useDisclosure();
  const {
    mutate: ingredientStockIn,
    isPending: isStockInPending,
    isError: isStockInError,
    error: stockInError,
    reset: resetStockIn,
  } = useIngredientStockIn();

  function handleClose() {
    closeStockInModal();
    resetStockIn();
  };

  return (
    <>
      <Button
        variant="outline"
        c="teal.9"
        bg="teal.1"
        leftSection={<IconArrowDownToArc size={16} />}
        onClick={openStockInModal}
        loading={isStockInPending}
      >
        Приход
      </Button>

      <ChangeModal
        title="Приход товара"
        description={`${ingredient.name} · сейчас ${formatStock(ingredient.current_stock)} 
          ${ingredient.unit === "kg" ? "кг" : "л"}
        `}
        closeModal={handleClose}
        opened={stockInModalOpened}
        content={
          <StockInForm
            ingredient={ingredient}
            errorMessage={isStockInError ? getErrorMessage(stockInError) : ""}
            children={
              <ModalFooter
                cancelLabel="Отмена"
                submitLabel="Оприходовать"
                isSubmitPending={isStockInPending}
                onClose={handleClose}
              />
            }
            onFormSubmit={(data) => {
              ingredientStockIn(
                { id: ingredient.id, data: data },
                {
                  onSuccess: () => {
                    handleClose();
                    toast.success(
                      `Оприходовано ${data.quantity} ${ingredient.unit === "kg" ? "кг" : "л"} ${ingredient.name}`,
                    );
                  },
                },
              );
            }}
          />
        }
        isChangeLoading={isStockInPending}
      />
    </>
  );
};
