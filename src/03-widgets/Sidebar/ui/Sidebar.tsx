import {
  Avatar,
  Badge,
  Box,
  Group,
  Indicator,
  Stack,
  Text,
} from "@mantine/core";
import { IconWorld, IconBuildingWarehouse, IconBuildingStore } from "@tabler/icons-react";
import {
  RestaurantAdminLinks,
  StoreKeeperLinks,
  SuperAdminLinks,
} from "../config/LinksData";
import { SidebarLink } from "./SidebarLink";
import { LogoutButton } from "@/04-features/auth";
import { useMe } from "@/05-entities/user";
import { ProfileButton } from "@/06-shared/ui";
import { useSuperAStats } from "@/05-entities/restaurant";
import { useDisclosure } from "@mantine/hooks";
import { CancelButton, ChangeModal } from "@/06-shared/ui";
import { ChangePasswordForm, ChangeUserDetailForm } from "@/04-features/user";
import { useRestAdminStats } from "@/05-entities/review";
import { getIngredientsStockStatus, useAllIngredients } from "@/05-entities/ingredients";

interface SidebarProps {
  collapsed: boolean;
  onSLinkClick: () => void;
}

export const Sidebar = ({ collapsed, onSLinkClick }: SidebarProps) => {
  const { data: user } = useMe();
  const runInSuperA = user?.role === "superadmin";
  const runInRestAdmin = user?.role === "restaurant_admin";
  const runInStorage = user?.role === "storekeeper";
  const restId = user?.restaurant?.id;
  const { data: stats } = useSuperAStats(runInSuperA);
  const { data: restAdminStats } = useRestAdminStats(
    restId,
    runInRestAdmin,
  );
  const { data: allIngredients } = useAllIngredients(restId, runInStorage);
  const [
    changeModalOpened,
    { open: openChangeModal, close: closeChangeModal },
  ] = useDisclosure();

  const RestaurantAdminHallLinks = RestaurantAdminLinks.filter(
    (link) => link.category === "Зал",
  );
  const RestaurantAdminControlLinks = RestaurantAdminLinks.filter(
    (link) => link.category === "Управление",
  );

  const lowIngredients = allIngredients?.filter((i) => getIngredientsStockStatus(i) === "low") ?? [];
  const lowIngredientsCount = lowIngredients.length;

  const showBadge = ({ indicatorColor, badgeContent, contentColor, bgColor }: {
    indicatorColor: string;
    badgeContent: string;
    contentColor: string;
    bgColor: string;
  }) => {
    if (collapsed) {
      return (
        <Indicator
          color={indicatorColor}
          size={6}
          processing
          style={{ position: "absolute", top: "0.5rem", right: "0.8rem" }}
        >
          <span></span>
        </Indicator>
      );
    }

    return (
      <Badge color={bgColor} size="sm">
        <Text c={contentColor} fw={600} size="xs" tt="lowercase">
          {badgeContent}
        </Text>
      </Badge>
    );
  };

  return (
    <Stack h="100%" justify="space-between">
      <Stack h="100%" flex={1}>
        <Stack gap={4}>
          <Group p={"xs"} gap={"xs"} justify={`${collapsed && "center"}`}>
            <img
              src="/favicon.svg"
              alt="RestoTable"
              className="pointer-events-none"
            />
            {!collapsed && (
              <Text fw={600}>
                Resto
                <Text component="span" c={"teal.8"} fw={600}>
                  Table
                </Text>
              </Text>
            )}
          </Group>

          <Group
            gap={8}
            className="border-[1.5px] border-[#DEE2E6]"
            bdrs={"sm"}
            py={5}
            px={"xs"}
            hidden={collapsed}
          >
            <Box bg={"gray.1"} c={"gray.5"} p={8} bdrs={"sm"}>
              {user?.role === "superadmin" ? (
                <IconWorld size={18} />
              ) : user?.role === "restaurant_admin" ? (
                <IconBuildingStore size={18} />
              ) : (
                <IconBuildingWarehouse size={18} />
              )}
            </Box>

            <Stack gap={0}>
              <Text fw={600} size="sm">
                {user?.role === "superadmin"
                  ? "Платформа"
                  : user?.restaurant?.name}
              </Text>
              <Text size={"xs"} c={"gray.6"}>
                {user?.role === "superadmin"
                  ? `${stats?.total} ресторанов`
                  : user?.role === "restaurant_admin"
                    ? "Администратор"
                    : "Склад"}
              </Text>
            </Stack>
          </Group>
        </Stack>

        <Stack gap="xs">
          <Text c="gray.5" fw={600} size="xs" lts="1px" hidden={collapsed}>
            {user?.role === "superadmin"
              ? "ПЛАТФОРМА"
              : user?.role === "restaurant_admin"
                ? "ЗАЛ"
                : "СКЛАД"}
          </Text>

          <Stack gap={5}>
            {user?.role === "superadmin" ? (
              SuperAdminLinks.map((link) => (
                <SidebarLink
                  key={link.id}
                  path={link.path}
                  label={link.label}
                  icon={link.icon}
                  collapsed={collapsed}
                  onLinkClick={onSLinkClick}
                  badge={
                    link.id === 1 && stats?.inactive && stats.inactive > 0
                      ? showBadge({
                          bgColor: "#eee",
                          indicatorColor: "#eee",
                          badgeContent: `неакт. ${stats?.inactive}`,
                          contentColor: "dark",
                        })
                      : null
                  }
                />
              ))
            ) : user?.role === "restaurant_admin" ? (
              <Stack gap={5}>
                {RestaurantAdminHallLinks.map((link) => (
                  <SidebarLink
                    key={link.id}
                    path={link.path}
                    label={link.label}
                    icon={link.icon}
                    collapsed={collapsed}
                    onLinkClick={onSLinkClick}
                    badge={
                      restAdminStats
                        ? link.id === 2
                          ? showBadge({
                              indicatorColor: "#79C790",
                              bgColor: "#79C790",
                              badgeContent: `${restAdminStats.tables.occupied}/${restAdminStats.tables.total}`,
                              contentColor: "white",
                            })
                          : link.id === 4 &&
                              restAdminStats.reservations.pending > 0
                            ? showBadge({
                                indicatorColor: "#5f3dc4",
                                bgColor: "#f3f0ff",
                                badgeContent: `${restAdminStats?.reservations.pending}`,
                                contentColor: "#5f3dc4",
                              })
                            : null
                        : null
                    }
                  />
                ))}

                {!collapsed && (
                  <Text c="gray.5" fw={600} size="xs" lts="1px">
                    УПРАВЛЕНИЕ
                  </Text>
                )}

                {RestaurantAdminControlLinks.map((link) => (
                  <SidebarLink
                    key={link.id}
                    path={link.path}
                    label={link.label}
                    icon={link.icon}
                    collapsed={collapsed}
                    onLinkClick={onSLinkClick}
                    badge={
                      restAdminStats
                        ? link.id === 5 &&
                          restAdminStats.menu.stop_count > 0 &&
                          showBadge({
                            indicatorColor: "#c92a2a",
                            bgColor: "#fff5f5",
                            badgeContent: `стоп ${restAdminStats.menu.stop_count}`,
                            contentColor: "#c92a2a",
                          })
                        : null
                    }
                  />
                ))}
              </Stack>
            ) : (
              StoreKeeperLinks.map((link) => (
                <SidebarLink
                  key={link.id}
                  path={link.path}
                  label={link.label}
                  icon={link.icon}
                  collapsed={collapsed}
                  onLinkClick={onSLinkClick}
                  badge={lowIngredientsCount > 0 && link.id === 2 ? showBadge({
                      indicatorColor: "#c92a2a",
                      contentColor: "#c92a2a",
                      bgColor: "#fff5f5",
                      badgeContent: `${lowIngredientsCount}`
                    }) : null
                  }
                />
              ))
            )}
          </Stack>
        </Stack>
      </Stack>

      {collapsed ? (
        <Stack align="center">
          <Avatar
            onClick={openChangeModal}
            color="teal.8"
            className="cursor-pointer"
          >
            <Text c="white" size="sm" fw={600}>
              {user?.first_name.charAt(0)}
              {user?.last_name.charAt(0)}
            </Text>
          </Avatar>

          <LogoutButton />
        </Stack>
      ) : (
        <Group
          justify="space-between"
          className="border-t border-[#E9ECEF] rounded-lg"
        >
          <Box onClick={openChangeModal}>
            <ProfileButton user={user} />
          </Box>

          <LogoutButton />
        </Group>
      )}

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
    </Stack>
  );
};
