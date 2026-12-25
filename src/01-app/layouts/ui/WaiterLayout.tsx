import { Header } from "@/03-widgets/Header";
import { AppShell, Group, Text } from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { Outlet, useMatch } from "react-router";
import { TodayReservationsButton } from "@/05-entities/reservations";
import { OrderAside, OrderHeader, OrderNavbar } from "@/03-widgets/WaiterOrder";

export const WaiterLayout = () => {
  const [opened] = useDisclosure();
  const orderMatch = useMatch("/waiter/order/:id");
  const isTableDetails = Boolean(orderMatch);
  const orderId = orderMatch?.params.id ? Number(orderMatch.params.id) : undefined;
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
          orderId && (
            <OrderHeader orderId={orderId} />
          )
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
          <OrderNavbar />
        </AppShell.Navbar>
      )}

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>

      {isTableDetails && (
        <AppShell.Aside visibleFrom="sm">
          <OrderAside />
        </AppShell.Aside>
      )}
    </AppShell>
  );
};
