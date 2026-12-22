import { IconArrowLeft, IconCalendarEvent } from "@tabler/icons-react";
import { Header } from "@/03-widgets/Header";
import { ActionIcon, AppShell, Button, Group, Text } from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { Outlet, useMatch } from "react-router";

export const WaiterLayout = () => {
  const [opened] = useDisclosure();
  const isTableDetails = Boolean(useMatch("/waiter/tables/:id"));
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
              tabs={
                isSmScreen ? (
                  <Button variant="outline" bdrs="sm" color="#dee2e6" c="dark" px="sm">
                    <Group gap={7} align="center">
                      <IconCalendarEvent size={18} />
                      <Text size="sm" fw={500}>
                        Брони сегодня
                      </Text>
                    </Group>
                  </Button>
                ) : (
                  <ActionIcon variant="outline" bdrs="sm" color="#dee2e6" c="dark" size="lg" aria-label="Брони сегодня">
                    <IconCalendarEvent size={16} />
                  </ActionIcon>
                )
              }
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
