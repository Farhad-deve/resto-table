import { TableCard, useTables } from "@/05-entities/tables";
import { useMyRestaurantId } from "@/05-entities/user";
import {
  Badge,
  ColorSwatch,
  Grid,
  Group,
  ScrollArea,
  Stack,
  Switch,
  Tabs,
  Text,
} from "@mantine/core";
import { IconBellRinging } from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate } from "react-router";

type TablesTabs = "free" | "occupied" | "reserved" | "all";

export const WaiterTablesPage = () => {
  const [activeTab, setActiveTab] = useState<TablesTabs>("all");
  const [tablesPage, setTablesPage] = useState(1);
  const navigate = useNavigate();
  const restId = useMyRestaurantId();
  const { data: tables, isPending: isTablesPending } = useTables(restId, {
    page: tablesPage,
  });

  return (
    <Stack maw={1400} mx="auto" gap="lg">
      {/* Готово к подаче блок */}
      <Group
        bg="teal.8"
        justify="space-between"
        align="center"
        bdrs="sm"
        p="sm"
      >
        <Group c="white" wrap="nowrap" gap={10} miw={150}>
          <IconBellRinging size={24} />
          <Text fw={600} size="md">
            Готово к подаче
          </Text>
        </Group>

        <ScrollArea.Autosize scrollbars="x" scrollbarSize={3}>
          <Group wrap="nowrap" gap="sm">
            <Group
              onClick={() => navigate("/waiter/tables/1")}
              miw={95}
              justify="center"
              c="white"
              bdrs="sm"
              bg="#ffffff38"
              p="xs"
              align="center"
              gap={8}
              className="cursor-pointer"
            >
              <Text size="sm" fw={600}>
                Стол 1
              </Text>
              <Badge bg="white" c="teal.8" size="sm">
                3
              </Badge>
            </Group>
          </Group>
        </ScrollArea.Autosize>
      </Group>

      <Group justify="space-between">
        <Group>
          <Group gap={8}>
            <ColorSwatch withShadow={false} size={8} color="#12b886" />
            <Text size="xs">Свободен</Text>
          </Group>

          <Group gap={8}>
            <ColorSwatch withShadow={false} size={8} color="#fa5252" />
            <Text size="xs">Занят</Text>
          </Group>

          <Group gap={8}>
            <ColorSwatch withShadow={false} size={8} color="#7950f2" />
            <Text size="xs">Бронь</Text>
          </Group>
        </Group>

        <Group>
          <Switch label="Только мои" withThumbIndicator={false} />

          <Tabs color="white" bg="gray.1" p={4} bdrs="sm" variant="pills"
            // value={activeTab}
            // onChange={(tab) => {
            //   if (tab) {
            //     setActiveTab(tab as TablesTabs);
            //     setPage(1);
            //     closeDrawer();
            //     setSelectedTableId(null);
            //   }
            // }}
          >
            <Tabs.List>
              <Tabs.Tab value="all" c="dark" fw={500} px="xs">
                Все
              </Tabs.Tab>

              <Tabs.Tab value="free" c="dark" fw={500} px="xs">
                Свободные
              </Tabs.Tab>

              <Tabs.Tab value="occupied" c="dark" fw={500} px="xs">
                Занятые
              </Tabs.Tab>

              <Tabs.Tab value="reserved" c="dark" fw={500} px="xs">
                Бронь
              </Tabs.Tab>
            </Tabs.List>
          </Tabs>
        </Group>
      </Group>

      <Grid>
        {tables?.results.map((table) => (
          <Grid.Col span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2 }}>
            {/* <TableCard
              table={table}

            /> */}
          </Grid.Col>
        ))}
      </Grid>
    </Stack>
  );
};
