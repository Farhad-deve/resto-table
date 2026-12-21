import type { TablerIcon } from "@tabler/icons-react";
import { Group, Text } from "@mantine/core";

import type { ReactNode } from "react";
import { NavLink } from "react-router";

interface SidebarLinkProps {
  path: string; 
  label: string;
  collapsed?: boolean;
  icon: TablerIcon;
  badge?: ReactNode;
  onLinkClick: () => void;
}

export const SidebarLink = ({ path, label, collapsed, icon: Icon, badge, onLinkClick } : SidebarLinkProps) => {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        isActive
          ? "bg-[#099268] text-white rounded-lg"
          : "hover:bg-teal-50 rounded-lg text-[#495057]"
      }
      onClick={onLinkClick}
    >
      <Group justify={`${!collapsed ? "space-between" : "center"}`} style={{ position: "relative" }} px="xs" py="sm">
        <Group gap={12}>
          <Icon size={18} />
          {!collapsed && (
            <Text size="xs" fw={600}>
              {label}
            </Text>
          )}
        </Group>
        {badge}
      </Group>
    </NavLink>
  );
};
