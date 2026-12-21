import type { TablerIcon } from "@tabler/icons-react";
import { Card, Drawer, Stack, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

import type { ReactNode } from "react";

interface DetailDrawerProps {
  emptyStateText: string;
  EmptyStateIcon: TablerIcon;
  content: ReactNode;
  actions: ReactNode;
  drawerTitle?: string;
  cardHeight?: number;
  isDrawerOpen: boolean;
  onDrawerClose: () => void;
}

export const DetailDrawer = ({
  emptyStateText,
  EmptyStateIcon,
  content,
  actions,
  drawerTitle,
  cardHeight,
  isDrawerOpen,
  onDrawerClose,
}: DetailDrawerProps) => {
  const isLgScreen = useMediaQuery("(min-width: 1200px)");

  return (
    <Card
      withBorder
      p={0}
      mih={cardHeight ? cardHeight : 400}
      style={{ position: "sticky", top: "5rem" }}
      className="hidden! lg:block!"
    >
      {!isDrawerOpen ? (
        <Stack p="xs" gap={8} align="center" justify="center" h={cardHeight ? cardHeight : 400}>
          <EmptyStateIcon color="gray" size={24} />
          <Text ta={"center"} size="sm" lh={"sm"} c={"gray"}>
            {emptyStateText}
          </Text>
        </Stack>
      ) : (
        <Stack gap={0}>
          {content}

          {actions}
        </Stack>
      )}

      {!isLgScreen && (
        <Drawer
          title={
            <Text fw={600} size="lg">
              {drawerTitle}
            </Text>
          }
          position="right"
          opened={isDrawerOpen}
          onClose={onDrawerClose}
          h={"100%"}
          padding={10}
        >
          {content}
          {actions}
        </Drawer>
      )}
    </Card>
  );
};
