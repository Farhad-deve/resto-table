import { IconChefHat, IconBuildingWarehouse, IconUser } from "@tabler/icons-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Group, Stack, Tabs, Text, TextInput } from "@mantine/core";
import { useState, type ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  createStaffSchema,
  type CreateStaffFormData,
} from "../../model/schemas";
import { ErrorAlert, PhoneInput } from "@/06-shared/ui";
import type { StaffRole } from "@/05-entities/staff";


interface CreateStaffFormProps {
  onFormSubmit: (values: CreateStaffFormData) => void;
  children: ReactNode;
  errorMessage: string;
}

export const CreateStaffForm = ({
  children,
  onFormSubmit,
  errorMessage,
}: CreateStaffFormProps) => {
  const [activeTab, setActiveTab] = useState<StaffRole>("waiter");

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    setValue,
  } = useForm<CreateStaffFormData>({
    resolver: zodResolver(createStaffSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      password: "",
      phone_number: "",
      role: activeTab,
    },
  });

  return (
    <form onSubmit={handleSubmit((values) => onFormSubmit(values))}>
      <Stack>
        <Stack px={24}>
          <Group>
            <TextInput
              placeholder="Введите имя"
              label="Имя"
              size="sm"
              {...register("first_name")}
              error={errors.first_name?.message}
              flex={1}
            />

            <TextInput
              placeholder="Введите фамилию"
              label="Фамилия"
              size="sm"
              {...register("last_name")}
              error={errors.last_name?.message}
              flex={1}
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

          <Stack gap={2}>
            <Text size="sm" fw={500}>
              Роль
            </Text>
            <Stack>
              <Tabs
                variant="pills"
                value={activeTab}
                onChange={(tab) => {
                  if (tab) {
                    setActiveTab(tab as StaffRole);
                    setValue("role", tab as StaffRole, {
                      shouldValidate: true,
                    });
                  }
                }}
              >
                <Tabs.List>
                  <Tabs.Tab
                    value="waiter"
                    className={`${activeTab === "waiter" ? "bg-teal-50! border! border-teal-700!" : "bg-white! border! border-gray-300!"}`}
                    flex={1}
                  >
                    <Stack align="center" justify="center" gap={3}>
                      <IconUser color="blue" />
                      <Text fw={600} c="dark" size="sm">
                        Официант
                      </Text>
                    </Stack>
                  </Tabs.Tab>

                  <Tabs.Tab
                    value="cook"
                    className={`${activeTab === "cook" ? "bg-teal-50! border! border-teal-700!" : "bg-white! border! border-gray-300!"}`}
                    flex={1}
                    mx={4}
                  >
                    <Stack align="center" justify="center" gap={3}>
                      <IconChefHat color="red" />
                      <Text fw={600} c="dark" size="sm">
                        Повар
                      </Text>
                    </Stack>
                  </Tabs.Tab>

                  <Tabs.Tab
                    value="storekeeper"
                    className={`${activeTab === "storekeeper" ? "bg-teal-50! border! border-teal-700!" : "bg-white! border! border-gray-300!"}`}
                    flex={1}
                  >
                    <Stack align="center" justify="center" gap={3}>
                      <IconBuildingWarehouse color="purple" />
                      <Text fw={600} c="dark" size="sm">
                        Склад
                      </Text>
                    </Stack>
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs>
              {errors.role && <Text size="xs" c="red">{errors.role.message}</Text>}
            </Stack>
          </Stack>

          <Stack gap={0}>
            <TextInput
              label="Пароль"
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
