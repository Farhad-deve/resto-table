import type { Ingredient } from "@/05-entities/ingredients";
import { zodResolver } from "@hookform/resolvers/zod";
import { Stack, TextInput } from "@mantine/core";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import {
  ingredientStockInSchema,
  type IngredientStockInFormData,
} from "../../model/schemas";
import { replaceCommaWithDot } from "@/06-shared/utils";
import { ErrorAlert } from "@/06-shared/ui";

interface StockInFormProps {
  children: ReactNode;
  ingredient: Ingredient;
  onFormSubmit: (values: IngredientStockInFormData) => void;
  errorMessage: string;
}

export const StockInForm = ({
  children,
  ingredient,
  onFormSubmit,
  errorMessage,
}: StockInFormProps) => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<IngredientStockInFormData>({
    resolver: zodResolver(ingredientStockInSchema),
    defaultValues: {
      quantity: "",
      reason: "",
    },
  });

  return (
    <form onSubmit={handleSubmit((values) => onFormSubmit(values))}>
      <Stack>
        <Stack px={24}>
          <TextInput
            label={`Количество, ${ingredient.unit === "kg" ? "кг" : "л"}`}
            placeholder="0"
            {...register("quantity", { setValueAs: (value) => replaceCommaWithDot(value) ?? "" })}
            error={errors.quantity?.message}
          />
          <TextInput
            label="Комментарий (необязательно)"
            placeholder="Поставщик, накладная"
            {...register("reason")}
            error={errors.reason?.message}
          />

          {errorMessage && (
            <ErrorAlert message={errorMessage} />
          )}
        </Stack>

        {children}
      </Stack>
    </form>
  );
};
