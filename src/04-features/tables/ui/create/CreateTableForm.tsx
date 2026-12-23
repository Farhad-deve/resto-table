import { Group, Stack, TextInput } from "@mantine/core";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { tableSchema, type TableFormData } from "../../model/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorAlert } from "@/06-shared/ui";

interface CreateTableFormProps {
  onFormSubmit: (values: TableFormData) => void;
  children: ReactNode;
  errorMessage: string;
}

export const CreateTableForm = ({
  onFormSubmit,
  children,
  errorMessage,
}: CreateTableFormProps) => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<TableFormData>({
    resolver: zodResolver(tableSchema),
    defaultValues: {
      number: "",
      seats: "4",
    },
  });

  return (
    <form onSubmit={handleSubmit((values) => onFormSubmit(values))}>
      <Stack>
        <Stack px={24}>
          <Group>
            <TextInput
              inputMode="numeric"
              placeholder="Номер"
              label="Номер"
              {...register("number")}
              error={errors.number?.message}
              flex={1}
            />
            <TextInput
              inputMode="numeric"
              placeholder="4"
              label="Мест"
              {...register("seats")}
              error={errors.seats?.message}
              flex={1}
            />
          </Group>

          {errorMessage && (
            <ErrorAlert message={errorMessage} />
          )}
        </Stack>

        {children}
      </Stack>
    </form>
  );
};
