import { zodResolver } from "@hookform/resolvers/zod";
import { Stack, Text, TextInput } from "@mantine/core";
import type { ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";
import { updateMenuCategorySchema, type UpdateMenuCategoryFormData } from "../../model/schemas";
import { ErrorAlert } from "@/06-shared/ui";

interface UpdateMenuCategoryFormProps {
  onFormSubmit: (values: UpdateMenuCategoryFormData) => void;
  children: ReactNode;
  errorMessage: string;
  defaultData: UpdateMenuCategoryFormData;
}

export const UpdateMenuCategoryForm = ({ children, errorMessage, onFormSubmit, defaultData }: UpdateMenuCategoryFormProps) => {
  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
  } = useForm<UpdateMenuCategoryFormData>({
    resolver: zodResolver(updateMenuCategorySchema),
    defaultValues: {
      name: defaultData.name,
      order_index: defaultData.order_index,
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
                    field.onChange(e.target.value.replace(/\D/g, ""));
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
