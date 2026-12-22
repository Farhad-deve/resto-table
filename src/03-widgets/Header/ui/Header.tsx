import { LogoutButton } from "@/04-features/auth";
import { ChangePasswordForm, ChangeUserDetailForm } from "@/04-features/user";
import { useMe } from "@/05-entities/user";
import { CancelButton, ChangeModal } from "@/06-shared/ui";
import { ProfileButton } from "@/06-shared/ui/ProfileButton";
import { Avatar, Box, Group, Stack, Text } from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import type { ReactElement } from "react";
import { Link } from "react-router";

interface HeaderProps {
  tabs?: ReactElement;
  logoName?: ReactElement;
}

export const Header = ({ tabs, logoName }: HeaderProps) => {
  const { data: user } = useMe();
  const [
    changeModalOpened,
    { open: openChangeModal, close: closeChangeModal },
  ] = useDisclosure();
  const isSmScreen = useMediaQuery("(min-width: 768px)");

  return (
    <header className="max-w-[1540px] w-full mx-auto">
      <Group justify="space-between" px="sm" align="center" w="100%">
        <Group>
          <Link to="/">
            <Group gap={10}>
              <img src="/favicon.svg" alt="Logo" className="w-8" />
              {logoName}
            </Group>
          </Link>

          <Group>{tabs}</Group>
        </Group>

        {isSmScreen ? (
          <Group gap={10}>
            <Box onClick={openChangeModal}>
              <ProfileButton user={user} />
            </Box>

            <LogoutButton />
          </Group>
        ) : (
          <Group gap={10}>
            <Avatar color="teal.8" size="2.2rem" onClick={openChangeModal}>
              <Text c="white" size="sm" fw={600}>
                {user?.first_name.charAt(0)}
                {user?.last_name.charAt(0)}
              </Text>
            </Avatar>

            <LogoutButton />
          </Group>
        )}
      </Group>

      <ChangeModal
        title="Профиль"
        opened={changeModalOpened}
        modalSize="lg"
        closeModal={closeChangeModal}
        content={
          <Stack>
            {user && (
              <ChangeUserDetailForm
                onSave={closeChangeModal}
                defaultData={user}
              />
            )}

            <ChangePasswordForm onSave={closeChangeModal} />

            <Group
              bg="#f8f9fa"
              gap={12}
              py={16}
              px={24}
              className="border-t border-[#e9ecef]"
            >
              <Group justify="space-between" w="100%">
                <LogoutButton logoutWithText />
                <CancelButton children="Закрыть" onCancel={closeChangeModal} />
              </Group>
            </Group>
          </Stack>
        }
      />
    </header>
  );
};
