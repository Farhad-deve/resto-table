import { Stack, Text, TextInput } from "@mantine/core";
import { useForm } from "react-hook-form";
import { updatePasswordStaffSchema, type UpdatePasswordStaffFormData } from "../../model/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ReactNode } from "react";
import { ErrorAlert } from "@/06-shared/ui";

interface UpdatePasswordStaffFormProps {
  onFormSubmit: (values: UpdatePasswordStaffFormData) => void;
  errorMessage: string;
  children: ReactNode;
}

export const UpdatePasswordStaffForm = ({ children, errorMessage, onFormSubmit }: UpdatePasswordStaffFormProps) => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<UpdatePasswordStaffFormData>({
    resolver: zodResolver(updatePasswordStaffSchema),
    defaultValues: {
      password: ""
    },
  });

  return (
    <form onSubmit={handleSubmit((values) => onFormSubmit(values))}>
      <Stack>
        <Stack px={24}>
          <Stack gap={0}>
            <TextInput
              label="Новый пароль"
              placeholder="Не меньше 8 символов"
              {...register("password")}
              size="sm"
              error={errors.password?.message}
            />
            <Text size="xs" c={"gray"}>
              Сообщите пароль сотруднику лично — он войдёт по телефону и этому
              паролю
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
