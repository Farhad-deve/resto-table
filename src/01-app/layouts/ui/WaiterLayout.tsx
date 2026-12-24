import { IconArrowLeft } from "@tabler/icons-react";
import { Header } from "@/03-widgets/Header";
import { ActionIcon, AppShell, Group, Text } from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { Outlet, useMatch } from "react-router";
import { TodayReservationsButton } from "@/05-entities/reservations";

export const WaiterLayout = () => {
  const [opened] = useDisclosure();
  const isTableDetails = Boolean(useMatch("/waiter/order/:id"));
  const isSmScreen = useMediaQuery("(min-width: 768px)");

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={
        isTableDetails
        ? { width: 230, breakpoint: "sm", collapsed: { mobile: !opened } }
        : undefined
      }
      aside={
        isTableDetails
        ? { width: 350, breakpoint: "sm", collapsed: { mobile: !opened } }
        : undefined
      }
      padding="sm"
      bg="#f8f9fa"
    >
      <AppShell.Header>
        {isTableDetails ? (
          <Group align="center" justify="space-between" h="100%" w="100%" px="sm">
            <Group>
              <ActionIcon aria-label="На главную" color="#dee2e6" variant="transparent" c="dark" size="lg" className="">
                <IconArrowLeft size={20} />
              </ActionIcon>
            </Group>

            <Group>

            </Group>
          </Group>
        ) : (
          <Group h="100%" w="100%">
            <Header
              logoName={
                <Text fw={600} size="xl">
                  Столы
                </Text>
              }
              tabs={<TodayReservationsButton iconButton={!isSmScreen} />}
            />
          </Group>
        )}
      </AppShell.Header>

      {isTableDetails && (
        <AppShell.Navbar visibleFrom="sm">
          Navbar
        </AppShell.Navbar>
      )}

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>

      {isTableDetails && (
        <AppShell.Aside visibleFrom="sm">
          Aside
        </AppShell.Aside>
      )}
    </AppShell>
  );
};
