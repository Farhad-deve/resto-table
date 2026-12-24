import { Box, Center, Drawer, Stack } from "@mantine/core";
import { useRef, useState, type ReactNode } from "react";

interface BottomDrawerProps {
  drawerOpened: boolean;
  onDrawerClose: () => void;
  content?: ReactNode;
  actions?: ReactNode;
}

export const BottomDrawer = ({
  drawerOpened,
  content,
  actions,
  onDrawerClose,
}: BottomDrawerProps) => {
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startY = useRef(0);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement;
    if (target.closest("button, a, input, select, textarea")) return

    setIsDragging(true);
    startY.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    const diff = e.clientY - startY.current;
    setDragY(diff > 0 ? diff : 0);
  }

  function handlePointerUp() {
    if (!isDragging) return;
    setIsDragging(false);

    if (dragY > 80) {
      onDrawerClose();
    } else {
      setDragY(0);
    }
  }

  return (
    <Drawer
      position="bottom"
      size="auto"
      opened={drawerOpened}
      onClose={onDrawerClose}
      withCloseButton={false}
      onExitTransitionEnd={() => setDragY(0)}
      styles={{
        inner: {
          justifyContent: "center",
          alignItems: "flex-end",
        },
        content: {
          width: "100%",
          height: "auto",
          maxWidth: 450,
          maxHeight: "90vh",
          backgroundColor: "transparent",
          boxShadow: "none",
          overflow: "visible",
        },
        body: {
          padding: 0,
        },
      }}
    >
      <Stack
        p="md"
        bg="var(--mantine-color-body)"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          boxShadow: "var(--mantine-shadow-lg)",
          transform: `translateY(${dragY}px)`,
          transition: isDragging ? "none" : "transform 200ms ease",
          cursor: isDragging ? "grabbing" : "grab",
          touchAction: "none",
          userSelect: "none",
        }}
      >
        <Center py="xs">
          <Box w={60} h={4} bg="gray.3" style={{ borderRadius: 999 }} />
        </Center>

        <Stack>
          {content}

          {actions}
        </Stack>
      </Stack>
    </Drawer>
  );
};
