import { Sidebar } from "@/03-widgets/Sidebar";
import { AppShell, Burger, Group } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Outlet } from "react-router";
import { useMediaQuery } from "@mantine/hooks";
import { useEffect } from "react";
import { BreadCrumbHeader } from "@/03-widgets/Header";

export const AdminPanelLayout = () => {
  const [sidebarOpened, { open: openSidebar, close: closeSidebar }] = useDisclosure();
  const [collapsed, { close: collapseSidebar, open: doNotCollapseSidebar }] = useDisclosure();
  const collapseOnSm = useMediaQuery("(min-width: 769px)");
  const doNotCollapseOnMobile = useMediaQuery("(min-width: 576px)");

  // If breakpoint reaches 768px, sidebar collapses.
  // If it is bigger than 768px, it opens.
  useEffect(() => {
    collapseOnSm ? collapseSidebar() : doNotCollapseSidebar();
  }, [collapseOnSm]);

  useEffect(() => {
    if (!sidebarOpened) return;
    
    const handleScroll = () => closeSidebar();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sidebarOpened, closeSidebar]);

  return (
    <>
      <AppShell
        layout="alt"
        header={{ height: 60 }}
        navbar={{
          width: collapsed ? 65 : 250,
          breakpoint: "xs",
          collapsed: { mobile: !sidebarOpened },
        }}
        padding="sm"
        bg="#f8f9fa"
      >
        <AppShell.Header>
          <Group h="100%" px="md">
            <div className="border rounded-md p-0.5 border-[#dee2e6] xs:hidden">
              <Burger
                opened={sidebarOpened}
                onClick={openSidebar}
                hiddenFrom="xs"
                size="xs"
                color="gray"
                aria-label="Menu"
              />
            </div>
            <BreadCrumbHeader />
          </Group>
        </AppShell.Header>

        <AppShell.Navbar p="xs" className={`max-xs:w-[85%]! max-xs:shadow-2xl`}>
          <Burger opened={sidebarOpened} onClick={closeSidebar} hiddenFrom="xs" size="sm" aria-label="Menu" />
          <Sidebar collapsed={doNotCollapseOnMobile && collapsed} onSLinkClick={closeSidebar} />
        </AppShell.Navbar>

        <AppShell.Main onClick={closeSidebar}>
          <Outlet />
        </AppShell.Main>
      </AppShell>
    </>
  );
};
