import type { IngredientUnit } from "@/05-entities/ingredients";
import { zodResolver } from "@hookform/resolvers/zod";
import { Group, Stack, Tabs, Text, TextInput } from "@mantine/core";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { updateIngredientSchema, type UpdateIngredientFormData } from "../../model/schemas";
import { replaceCommaWithDot } from "@/06-shared/utils";
import { ErrorAlert } from "@/06-shared/ui";

interface UpdateIngredientFormProps {
  onFormSubmit: (values: UpdateIngredientFormData) => void;
  children: ReactNode;
  errorMessage: string;
  defaultData: UpdateIngredientFormData;
}

export const UpdateIngredientForm = ({ children, errorMessage, onFormSubmit, defaultData }: UpdateIngredientFormProps) => {
  const [activeTab, setActiveTab] = useState<IngredientUnit>(defaultData.unit);

  const {
    handleSubmit,
    register,
    formState: { errors },
    setValue,
  } = useForm<UpdateIngredientFormData>({
    resolver: zodResolver(updateIngredientSchema),
    defaultValues: {
      name: defaultData.name,
      min_stock: defaultData.min_stock,
      unit: defaultData.unit,
    },
  });

  return (
    <form onSubmit={handleSubmit((values) => onFormSubmit(values))}>
      <Stack>
        <Stack px={24}>
          <TextInput
            placeholder="Введите название"
            label="Название"
            {...register("name")}
            error={errors.name?.message}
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
                setActiveTab(tab as IngredientUnit);
                setValue("unit", tab as IngredientUnit, {
                  shouldValidate: true,
                });
              }
            }}
          >
            <Tabs.List>
              <Tabs.Tab flex={1} value="kg" fw={500} c="dark" px="xs">
                кг
              </Tabs.Tab>

              <Tabs.Tab flex={1} value="l" fw={500} c="dark" px="xs">
                л
              </Tabs.Tab>
            </Tabs.List>
          </Tabs>

          <Group>
            <TextInput
              inputMode="numeric"
              placeholder="0"
              label={`Минимум, ${activeTab === "kg" ? "кг" : "л"}`}
              {...register("min_stock", {
                setValueAs: (value) => replaceCommaWithDot(value),
              })}
              error={errors.min_stock?.message}
              flex={1}
            />
          </Group>

          <Text c="gray" size="xs">
            Минимум нужен для подсказок «Мало» и «Нужно заказать».
          </Text>

          {errorMessage && (
            <ErrorAlert message={errorMessage} />
          )}
        </Stack>

        {children}
      </Stack>
    </form>
  );
};
