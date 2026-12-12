import { zodResolver } from "@hookform/resolvers/zod";
import { Stack, Text, TextInput } from "@mantine/core";
import type { ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  createMenuCategorySchema,
  type CreateMenuCategoryFormData,
} from "../../model/schemas";
import { ErrorAlert } from "@/06-shared/ui";

interface CreateMenuCategoryFormProps {
  onFormSubmit: (values: CreateMenuCategoryFormData) => void;
  children: ReactNode;
  errorMessage: string;
  nextOrderIndex: string;
}

export const CreateMenuCategoryForm = ({
  children,
  errorMessage,
  onFormSubmit,
  nextOrderIndex
}: CreateMenuCategoryFormProps) => {
  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
  } = useForm<CreateMenuCategoryFormData>({
    resolver: zodResolver(createMenuCategorySchema),
    defaultValues: {
      name: "",
      order_index: nextOrderIndex
    },
  });

  return (
    <form onSubmit={handleSubmit((values) => onFormSubmit(values))}>
      <Stack>
        <Stack px={24}>
          <TextInput
            placeholder="Название категории"
            label="Название"
            {...register("name")}
            error={errors.name?.message}
          />
          <Stack gap={0}>
            <Controller
              name="order_index"
              control={control}
              render={({ field }) => (
                <TextInput
                  inputMode="numeric"
                  placeholder="1"
                  label="Порядок в меню"
                  value={field.value ?? ""}
                  onBlur={field.onBlur}
                  ref={field.ref}
                  maxLength={3}
                  onChange={(e) => {
                    field.onChange(e.target.value.replace(/\D/g, ""))
                  }}
                  error={errors.order_index?.message}
                />
              )}
            />

            <Text c="gray" size="xs">
              Чем меньше число, тем выше категория
            </Text>
          </Stack>

          {errorMessage && (
            <ErrorAlert message={errorMessage} />
          )}
        </Stack>

        {children}
      </Stack>
    </form>
  );
};
