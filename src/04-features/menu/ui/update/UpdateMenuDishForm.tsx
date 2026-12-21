import { IconPlus, IconX } from "@tabler/icons-react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ActionIcon,
  Button,
  Group,
  ScrollArea,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";

import type { ReactNode } from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import {
  updateMenuDishSchema,
  type UpdateMenuDishFormData,
} from "../../model/schemas";
import type { Ingredient } from "@/05-entities/ingredients";
import { sanitizeDecimalInput } from "@/06-shared/utils";
import { MENU_DISH_UNIT, type MenuDishDetail, type MenuDishRecipeItem, type MenuDishUnit } from "@/05-entities/menu";
import { getCompatibleRecipeUnit } from "../../utils/getCompatibleRecipeUnit";
import { ErrorAlert } from "@/06-shared/ui";

interface UpdateMenuDishFormProps {
  onFormSubmit: (values: UpdateMenuDishFormData) => void;
  children: ReactNode;
  errorMessage: string;
  allIngredients: Ingredient[];
  isAllIngredientsPending: boolean;
  menuDish: MenuDishDetail;
  menuRecipeItems: MenuDishRecipeItem[]
}

const UNIT_LABELS: Record<MenuDishUnit, string> = {
  kg: "кг",
  gr: "г",
  mg: "мг",
  l: "л",
  ml: "мл",
  none: "—",
};

export const UpdateMenuDishForm = ({
  children,
  errorMessage,
  onFormSubmit,
  allIngredients,
  isAllIngredientsPending,
  menuDish,
  menuRecipeItems
}: UpdateMenuDishFormProps) => {
  const {
    handleSubmit,
    control,
    register,
    formState: { errors },
    setValue,
    getValues,
  } = useForm<UpdateMenuDishFormData>({
    resolver: zodResolver(updateMenuDishSchema),
    defaultValues: {
      name: menuDish.name,
      price: menuDish.price.split(".")[0],
      description: menuDish.description ?? "",
      recipe_items: menuRecipeItems.map((recipeItem) => ({
        id: recipeItem.id,
        ingredient: recipeItem.ingredient,
        quantity_per_serving: recipeItem.quantity_per_serving.split(".")[0],
        unit: recipeItem.unit
      })),
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: control,
    name: "recipe_items",
  });

  const recipeItems = useWatch({ control, name: "recipe_items" }) ?? [];
  const selectedIngredientIds = new Set(
    recipeItems.map((item) => item.ingredient).filter(Boolean),
  );

  const ingredientOptions =
    allIngredients?.map((i) => ({
      value: String(i.id),
      label: `${i.name} (${i.unit === "kg" ? "кг" : "л"})`,
    })) ?? [];

  const unitOptions = MENU_DISH_UNIT.map((unit) => ({
    value: unit,
    label: UNIT_LABELS[unit],
  }));

  const renderRecipeItem = ({
    key,
    index,
    withLabels,
  }: {
    key: string;
    index: number;
    withLabels: boolean;
  }) => {
    const itemErrors = errors.recipe_items?.[index];
    const currentIngredientId = recipeItems[index]?.ingredient ?? 0;

    const availableIngredientOptions = ingredientOptions.filter((option) => {
      const id = Number(option.value);
      return id === currentIngredientId || !selectedIngredientIds.has(id);
    });

    return (
      <Group key={key} gap={10}>
        <Stack flex={1} gap={0} miw={200}>
          {withLabels && (
            <Text c="gray" size="xs">
              Ингредиент
            </Text>
          )}
          <Controller
            control={control}
            name={`recipe_items.${index}.ingredient`}
            render={({ field }) => (
              <Select
                value={field.value ? String(field.value) : null}
                data={availableIngredientOptions}
                onChange={(v) => {
                  const ingredientId = v ? Number(v) : 0;
                  field.onChange(ingredientId);

                  if (!ingredientId) return;
                  const ingredient = allIngredients.find(
                    (i) => i.id === ingredientId,
                  );
                  if (!ingredient) return;

                  const currentUnit = getValues(`recipe_items.${index}.unit`);
                  const nextUnit = getCompatibleRecipeUnit(
                    ingredient.unit,
                    currentUnit,
                  );
                  setValue(`recipe_items.${index}.unit`, nextUnit);
                }}
                error={itemErrors?.ingredient?.message}
                disabled={isAllIngredientsPending}
                flex={1}
                miw={200}
                searchable
                placeholder="Найти"
              />
            )}
          />
        </Stack>

        <Stack gap={0} maw={120}>
          {withLabels && (
            <Text c="gray" size="xs">
              Кол-во
            </Text>
          )}
          <Controller
            control={control}
            name={`recipe_items.${index}.quantity_per_serving`}
            render={({ field }) => (
              <TextInput
                value={field.value}
                ref={field.ref}
                onBlur={field.onBlur}
                onChange={(e) => {
                  const text = sanitizeDecimalInput(e.target.value);
                  if (text !== null) field.onChange(text);
                }}
                maw={120}
                placeholder="150"
                error={itemErrors?.quantity_per_serving?.message}
              />
            )}
          />
        </Stack>

        <Stack gap={0} maw={100}>
          {withLabels && (
            <Text c="gray" size="xs">
              Ед.
            </Text>
          )}
          <Controller
            control={control}
            name={`recipe_items.${index}.unit`}
            render={({ field }) => (
              <Select
                data={unitOptions}
                value={field.value}
                onChange={field.onChange}
                maw={100}
                error={itemErrors?.unit?.message}
              />
            )}
          />
        </Stack>

        <ActionIcon
          variant="transparent"
          size="lg"
          className="hover:bg-gray-100!"
          onClick={() => remove(index)}
          disabled={fields.length === 1}
        >
          <IconX color="red" size={16} />
        </ActionIcon>
      </Group>
    );
  };

  const RecipeItems = fields.map((field, index) => {
    return renderRecipeItem({ key: field.id, index, withLabels: index === 0 });
  });

  return (
    <form onSubmit={handleSubmit((values) => onFormSubmit(values))}>
      <Stack>
        <ScrollArea.Autosize>
          <Stack px={24}>
            <TextInput
              placeholder="Введите название блюда"
              label="Название"
              {...register("name")}
              error={errors.name?.message}
            />
            <Controller
              control={control}
              name="price"
              render={({ field }) => (
                <TextInput
                  inputMode="numeric"
                  placeholder="45000"
                  label="Цена, сум"
                  value={field.value}
                  ref={field.ref}
                  onBlur={field.onBlur}
                  error={errors.price?.message}
                  onChange={(e) => {
                    field.onChange(e.target.value.replace(/\D/g, ""));
                  }}
                />
              )}
            />

            <Textarea
              placeholder="Состав и особенности блюда"
              label="Описания (необязательно)"
              {...register("description")}
              rows={3}
            />

            <Stack>
              <Group gap={5}>
                <Text fw={600} size="sm">
                  Ингредиенты
                </Text>
                <Text size="xs" c="gray">
                  на 1 порцию — списываются со склада при приготовлении
                </Text>
              </Group>

              <Stack gap="xs">
                {RecipeItems}

                <Group justify="flex-start">
                  <Button
                    onClick={() =>
                      append({
                        quantity_per_serving: "",
                        unit: "gr",
                        ingredient: 0,
                      })
                    }
                    size="xs"
                    leftSection={<IconPlus size={16} />}
                  >
                    Добавить ингредиент
                  </Button>
                </Group>

                {errors.recipe_items?.message && (
                  <Text c="red" size="xs">{errors.recipe_items.message}</Text>
                )}
              </Stack>
            </Stack>

            {errorMessage && (
              <ErrorAlert message={errorMessage} />
            )}
          </Stack>
        </ScrollArea.Autosize>

        {children}
      </Stack>
    </form>
  );
};
