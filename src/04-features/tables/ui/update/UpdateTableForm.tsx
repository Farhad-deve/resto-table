import { zodResolver } from "@hookform/resolvers/zod";
import { Group, Stack, Text, TextInput } from "@mantine/core";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { tableSchema, type TableFormData } from "../../model/schemas";
import { ErrorAlert } from "@/06-shared/ui";

interface UpdateTableFormProps {
  children: ReactNode;
  errorMessage: string;
  onFormSubmit: (values: TableFormData) => void;
  defaultData: Partial<TableFormData>;
}

export const UpdateTableForm = ({
  children,
  defaultData,
  errorMessage,
  onFormSubmit,
}: UpdateTableFormProps) => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<TableFormData>({
    resolver: zodResolver(tableSchema),
    defaultValues: {
      number: defaultData.number,
      seats: defaultData.seats,
    },
  });

  return (
    <form onSubmit={handleSubmit((values) => onFormSubmit(values))}>
      <Stack>
        <Stack px={24}>
          <Group>
            <TextInput
              inputMode="numeric"
              placeholder="авто"
              label="Номер"
              {...register("number")}
              error={errors.number?.message}
              maw={180}
            />
            <TextInput
              inputMode="numeric"
              placeholder="4"
              label="Мест"
              {...register("seats")}
              error={errors.seats?.message}
              maw={180}
            />
          </Group>
          <Text c="gray" size="xs">
            Если номер не указан, будет выбран следующий свободный.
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
