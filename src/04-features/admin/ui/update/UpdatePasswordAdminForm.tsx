import { zodResolver } from "@hookform/resolvers/zod";
import { Stack, Text, TextInput } from "@mantine/core";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import {
  updatePasswordAdminSchema,
  type UpdatePasswordAdminFormData,
} from "../../model/schemas";
import type { RestaurantAdmin } from "@/05-entities/admin";
import { ErrorAlert } from "@/06-shared/ui";

interface UpdatePasswordAdminFormProps {
  onFormSubmit: (values: UpdatePasswordAdminFormData) => void;
  children: ReactNode;
  errorMessage: string;
  oldData: Partial<RestaurantAdmin>;
}

export const UpdatePasswordAdminForm = ({
  onFormSubmit,
  children,
  errorMessage,
  oldData,
}: UpdatePasswordAdminFormProps) => {
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdatePasswordAdminFormData>({
    resolver: zodResolver(updatePasswordAdminSchema),
    defaultValues: {
      phone_number: oldData.phone_number,
      new_password: "",
    },
  });

  return (
    <form onSubmit={handleSubmit((values) => onFormSubmit(values))}>
      <Stack px={24} pb={16} gap="sm">
        <TextInput
          label="Новый пароль"
          placeholder="Не меньше 8 символов"
          {...register("new_password")}
          size="sm"
          error={errors.new_password?.message}
        />
        <Text size="xs" c={"gray"}>
          Сообщите его администратору лично.
        </Text>

        {errorMessage && (
          <ErrorAlert message={errorMessage} />
        )}
      </Stack>

      {children}
    </form>
  );
};
