import { Group, Stack, Tabs, Text, TextInput } from "@mantine/core";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import {
  createIngredientSchema,
  type CreateIngredientFormData,
} from "../../model/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import type { IngredientUnit } from "@/05-entities/ingredients";
import { replaceCommaWithDot } from "@/06-shared/utils";
import { ErrorAlert } from "@/06-shared/ui";

interface CreateIngredientFormProps {
  onFormSubmit: (values: CreateIngredientFormData) => void;
  children: ReactNode;
  errorMessage: string;
}

export const CreateIngredientForm = ({
  children,
  errorMessage,
  onFormSubmit,
}: CreateIngredientFormProps) => {
  const [activeTab, setActiveTab] = useState<IngredientUnit>("kg");

  const {
    handleSubmit,
    register,
    formState: { errors },
    setValue,
  } = useForm<CreateIngredientFormData>({
    resolver: zodResolver(createIngredientSchema),
    defaultValues: {
      name: "",
      current_stock: "",
      min_stock: "",
      unit: activeTab,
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
              placeholder="0"
              label={`Начальный остаток, ${activeTab === "kg" ? "кг" : "л"}`}
              {...register("current_stock", {
                setValueAs: (value) => replaceCommaWithDot(value),
              })}
              error={errors.current_stock?.message}
              flex={1}
            />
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
