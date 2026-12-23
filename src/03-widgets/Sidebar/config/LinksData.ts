import { IconShield, IconBuildingStore, IconLayoutDashboard, IconArmchair, IconReceipt, IconToolsKitchen2, IconBuildingWarehouse, IconIdBadge2, IconArrowDownToArc, IconCalendarEvent } from "@tabler/icons-react";


export const SuperAdminLinks = [
  { id: 1, label: "Рестораны", path: "/super-admin/restaurants", icon: IconBuildingStore },
  { id: 2, label: "Администраторы", path: "/super-admin/admins", icon: IconShield },
];

export const RestaurantAdminLinks = [
  { id: 1, category: "Зал", label: "Обзор", path: "/admin/review", icon: IconLayoutDashboard },
  { id: 2, category: "Зал", label: "Столы", path: "/admin/tables", icon: IconArmchair },
  { id: 3, category: "Зал", label: "Заказы", path: "/admin/orders", icon: IconReceipt },
  { id: 4, category: "Зал", label: "Брони", path: "/admin/reservations", icon: IconCalendarEvent },
  { id: 5, category: "Управление", label: "Меню", path: "/admin/menu", icon: IconToolsKitchen2 },
  { id: 6, category: "Управление", label: "Склад", path: "/admin/storage", icon: IconBuildingWarehouse },
  { id: 7, category: "Управление", label: "Сотрудники", path: "/admin/staff", icon: IconIdBadge2 },
];

export const StoreKeeperLinks = [
  { id: 1, label: "Обзор", path: "/storage/review", icon: IconLayoutDashboard },
  { id: 2, label: "Остатки", path: "/storage/remains", icon: IconBuildingWarehouse },
  { id: 3, label: "Приход", path: "/storage/stock-in", icon: IconArrowDownToArc },
];
