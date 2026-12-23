import { replaceCommaWithDot } from "@/06-shared/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { Stack, Tabs, TextInput } from "@mantine/core";
import { type ReactNode } from "react";
import { useForm } from "react-hook-form";
import {
  createIngredientStockOutSchema,
  type IngredientStockOutFormData,
} from "../../model/schemas";
import type { Ingredient } from "@/05-entities/ingredients";
import { ErrorAlert } from "@/06-shared/ui";

interface StockOutFormProps {
  onFormSubmit: (values: IngredientStockOutFormData) => void;
  children: ReactNode;
  errorMessage: string;
  ingredient: Ingredient;
}

const REASONS_TABS = ["Порча", "Корректировка", "Персонал"] as const;
type ReasonTabs = (typeof REASONS_TABS)[number];

export const StockOutForm = ({
  children,
  errorMessage,
  onFormSubmit,
  ingredient,
}: StockOutFormProps) => {
  const {
    handleSubmit,
    register,
    formState: { errors },
    setValue,
    watch,
  } = useForm<IngredientStockOutFormData>({
    resolver: zodResolver(createIngredientStockOutSchema(ingredient.current_stock, ingredient.unit)),
    defaultValues: {
      quantity: "",
      reason: "Порча",
    },
  });

  const reasonValue = watch("reason");
  const activeTab = REASONS_TABS.find((tab) => tab === reasonValue.trim()) ?? null;

  return (
    <form onSubmit={handleSubmit((values) => onFormSubmit(values))}>
      <Stack>
        <Stack px={24}>
          <TextInput
            label={`Количество, ${ingredient.unit === "kg" ? "кг" : "л"}`}
            placeholder="0"
            {...register("quantity", {
              setValueAs: (value) => replaceCommaWithDot(value) ?? "",
            })}
            error={errors.quantity?.message}
          />

          <Tabs
            color="white"
            bg="gray.1"
            p={4}
            bdrs="sm"
            variant="pills"
            value={activeTab}
            onChange={(tab) => {
              if (tab) {
                setValue("reason", tab as ReasonTabs, { shouldValidate: true });
              }
            }}
          >
            <Tabs.List>
              <Tabs.Tab flex={1} value="Порча" fw={500} c="dark" px="xs">
                Порча
              </Tabs.Tab>

              <Tabs.Tab
                flex={1}
                value="Корректировка"
                fw={500}
                c="dark"
                px="xs"
              >
                Корректировка
              </Tabs.Tab>

              <Tabs.Tab flex={1} value="Персонал" fw={500} c="dark" px="xs">
                Персонал
              </Tabs.Tab>
            </Tabs.List>
          </Tabs>

          <TextInput
            label="Причина"
            placeholder="Например, порча или просрочка"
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
