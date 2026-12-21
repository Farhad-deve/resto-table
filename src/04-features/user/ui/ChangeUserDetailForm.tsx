import { IconDeviceFloppy } from "@tabler/icons-react";
import { ErrorAlert, PhoneInput, SubmitButton } from "@/06-shared/ui";
import { Group, Stack, Text, TextInput } from "@mantine/core";

import { Controller, useForm } from "react-hook-form";
import { userSchema, type UpdateUserFormData } from "../model/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUpdateMe, type User } from "@/05-entities/user";
import { getErrorMessage } from "@/06-shared/utils";
import { userToFormValues } from "../utils/userToFormValues";

interface ChangeUserDetailFormProps {
  defaultData: User;
  onSave: () => void;
}

export const ChangeUserDetailForm = ({
  defaultData,
  onSave,
}: ChangeUserDetailFormProps) => {
  const {
    mutate: updateMe,
    isPending: isUpdatePending,
    isError: isUpdateError,
    error: updateError,
  } = useUpdateMe();

  const {
    control,
    register,
    formState: { errors, isDirty },
    handleSubmit,
  } = useForm<UpdateUserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: userToFormValues(defaultData),
  });

  return (
    <form
      onSubmit={handleSubmit((values) =>
        updateMe(values, { onSuccess: () => onSave() }),
      )}
    >
      <Stack px={24}>
        <Stack>
          <Text fw={600} size="sm">
            Личные данные
          </Text>

          <Group>
            <TextInput
              label="Имя"
              placeholder="Введите имя"
              {...register("first_name")}
              size="sm"
              flex={1}
              error={errors.first_name?.message}
            />
            <TextInput
              label="Фамилия"
              placeholder="Введите фамиля"
              {...register("last_name")}
              size="sm"
              flex={1}
              error={errors.last_name?.message}
            />
          </Group>

          <Controller
            name="phone_number"
            control={control}
            render={({ field }) => (
              <PhoneInput
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={errors.phone_number?.message}
              />
            )}
          />

          <TextInput
            label="Email"
            placeholder="name@mail.com"
            {...register("email")}
            size="sm"
            error={errors.email?.message}
          />
        </Stack>

        {isUpdateError && (
          <ErrorAlert message={getErrorMessage(updateError)} />
        )}

        <Group justify="flex-end">
          <SubmitButton
            children="Сохранить"
            leftSection={<IconDeviceFloppy size={16} />}
            isDisabled={!isDirty}
            isSubmitLoading={isUpdatePending}
          />
        </Group>
      </Stack>
    </form>
  );
};
