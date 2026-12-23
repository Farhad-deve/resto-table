import { SkeletonLoading } from "@/03-widgets/SkeletonLoading";
import {
  CreateIngredientButton,
  DeleteIngredientButton,
  StockInButton,
  StockOutButton,
  UpdateIngredientButton,
} from "@/04-features/ingredients";
import {
  formatStock,
  getIngredientsStockStatus,
  getTransactionKind,
  stockLook,
  transactionLook,
  useAllIngredients,
  useIngredients,
  useTransactions,
} from "@/05-entities/ingredients";
import type { StockStatus } from "@/05-entities/ingredients";
import { useMyRestaurantId } from "@/05-entities/user";
import { DetailDrawer, InfoTable } from "@/06-shared/ui";
import {
  calculatePageItems,
  getGivenDate,
  getGivenTime,
} from "@/06-shared/utils";
import {
  ActionIcon,
  Badge,
  Grid,
  Group,
  Progress,
  Stack,
  Table,
  Tabs,
  Text,
  TextInput,
  ThemeIcon,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import {
  IconSearch,
  IconBuildingWarehouse,
  IconX,
  IconHistory,
} from "@tabler/icons-react";
import { useMemo, useState } from "react";
import { IngredientsTableHeaderData } from "../config/TablesData";
import { useSearchParams } from "react-router";

type IngredientTabs = "all" | StockStatus;
type PageTabs = "stock" | "transactions";

export const StorageRemainsPage = () => {
  const [searchParams] = useSearchParams();
  const shouldSwitch = searchParams.get("tab") === "transactions";
  const [activeTab, setActiveTab] = useState<IngredientTabs>("all");
  const [activePageTab, setActivePageTab] = useState<PageTabs>(() => shouldSwitch ? "transactions" : "stock");
  const [stockPage, setStockPage] = useState(1);
  const [transactionPage, setTransactionPage] = useState(1);
  const [search, setSearch] = useState("");
  const [selectedIngredientId, setSelectedIngredientId] = useState<number | null>(null);
  const [drawerOpened, { open: openDrawer, close: closeDrawer }] = useDisclosure();
  const isLgScreen = useMediaQuery("(min-width: 1200px)");

  const restId = useMyRestaurantId();
  const { data: ingredients } = useIngredients(restId);
  const { data: allIngredients, isPending: isAllIngredientsPending } = useAllIngredients(restId);
  const { data: transactions, isPending: isTransactionsPending } = useTransactions(restId, { page: transactionPage });

  const stockOrder: Record<StockStatus, number> = {
    out: 0,
    low: 1,
    normal: 2,
  };

  const filteredAllIngredients = useMemo(() => {
    return allIngredients?.filter((ingredient) => {
      const tabOk =
        activeTab === "all" ||
        getIngredientsStockStatus(ingredient) === activeTab;

      const query = search.trim().toLowerCase();
      const ingredientName = ingredient.name.toLowerCase();

      const searchOk = !query || ingredientName.includes(query);

      return tabOk && searchOk;
    });
  }, [activeTab, allIngredients, search]);

  const sortedAllIngredients = useMemo(() => {
    return filteredAllIngredients
      ?.slice()
      .sort(
        (a, b) =>
          stockOrder[getIngredientsStockStatus(a)] -
            stockOrder[getIngredientsStockStatus(b)] ||
          a.name.localeCompare(b.name, "ru"),
      );
  }, [filteredAllIngredients]);

  const itemsPerPage = 10;
  const startIndex = (stockPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const pagedIngredients = sortedAllIngredients?.slice(startIndex, endIndex);

  const selectedIngredient = pagedIngredients?.find(
    (ingredient) => ingredient.id === selectedIngredientId,
  );
  const selectedIngStockStatus = selectedIngredient && getIngredientsStockStatus(selectedIngredient);
  const selectedStockLook = selectedIngStockStatus && stockLook[selectedIngStockStatus];

  const selectedIngMinStock = Number(selectedIngredient?.min_stock);
  const selectedIngCurrentStock = Number(selectedIngredient?.current_stock);

  const selectedIngProgressValue =
    selectedIngMinStock > 0
      ? Math.min(100, (selectedIngCurrentStock / (selectedIngMinStock * 2)) * 100)
      : 0;

  const stockTableBodyRows = pagedIngredients?.map((ingredient) => {
    const stockStatus = getIngredientsStockStatus(ingredient);
    const stockColor = stockLook[stockStatus];
    return (
      <Table.Tr
        key={ingredient.id}
        className={`cursor-pointer border-b! border-b-gray-200! 
          ${selectedIngredient?.id === ingredient.id ? "bg-teal-50!" : ""}
        `}
        onClick={() => {
          setSelectedIngredientId(ingredient.id);
          openDrawer();
        }}
      >
        <Table.Td>
          <Text fw={600} size="xs">
            {ingredient.name}
          </Text>
        </Table.Td>

        <Table.Td>
          <Text size="xs" c="gray">
            {ingredient.unit === "kg" ? "кг" : "л"}
          </Text>
        </Table.Td>

        <Table.Td>
          <Text fw={500} c={stockColor?.textColor} size="xs">
            {formatStock(ingredient.current_stock)}
          </Text>
        </Table.Td>

        <Table.Td>
          <Text size="xs" c="gray">
            {Number(ingredient.min_stock) > 0
              ? formatStock(ingredient.min_stock)
              : "-"}
          </Text>
        </Table.Td>

        <Table.Td>
          {stockStatus === "low" ? (
            <Badge
              color="gray.4"
              c="dark"
              variant="outline"
              leftSection={
                <div className="w-1.5 h-1.5 bg-[#fab005] rounded-full"></div>
              }
            >
              <Text fw={500} tt={"capitalize"} size="xs">
                Мало
              </Text>
            </Badge>
          ) : stockStatus === "out" ? (
            <Badge
              color="gray.4"
              c="dark"
              variant="outline"
              leftSection={
                <div className="w-1.5 h-1.5 bg-[#fa5252] rounded-full"></div>
              }
            >
              <Text fw={500} tt="capitalize" size="xs">
                Нет
              </Text>
            </Badge>
          ) : (
            <Badge
              color="gray.4"
              c="dark"
              variant="outline"
              leftSection={
                <div className="w-1.5 h-1.5 bg-[#40c057] rounded-full"></div>
              }
            >
              <Text fw={500} tt="capitalize" size="xs">
                Норма
              </Text>
            </Badge>
          )}
        </Table.Td>
      </Table.Tr>
    );
  });
  const lowIngredients = allIngredients?.filter((i) => getIngredientsStockStatus(i) === "low") ?? [];

  const ingredientById: Record<
    number,
    | {
        ingredientName: string;
        ingredientUnit: string;
      }
    | undefined
  > = Object.fromEntries(
    allIngredients?.map((ing) => [
      ing.id,
      {
        ingredientName: ing.name,
        ingredientUnit: ing.unit === "kg" ? "кг" : "л",
      },
    ]) ?? [],
  );

  const transactionTabeBodyRows = transactions?.results.map((transaction) => {
    const ing = ingredientById[transaction.ingredient];
    const transactionKind = getTransactionKind(transaction);
    const TranLook = transactionLook[transactionKind];
    return (
      <Table.Tr key={transaction.id} className="border-b! border-b-gray-200!">
        <Table.Td>
          <Group wrap="nowrap">
            <ThemeIcon color={TranLook.bgColor}>
              <TranLook.icon size={16} color={TranLook.textIconColor} />
            </ThemeIcon>

            <Stack gap={0}>
              <Text size="sm" fw={600}>
                {ing?.ingredientName}
              </Text>

              <Text c="gray" size="xs">
                {transaction.reason}
              </Text>
            </Stack>
          </Group>
        </Table.Td>

        <Table.Td>
          <Group justify="space-between">
            <Text size="sm" c={TranLook.textIconColor} fw={600}>
              {transactionKind === "in" ? "+" : "-"}
              {formatStock(transaction.quantity)} {ing?.ingredientUnit}
            </Text>

            <Group gap="sm" wrap="nowrap">
              <Text c="gray" size="sm">
                {getGivenDate(transaction.created_at)}
              </Text>
              <Text c="gray" size="sm">
                |
              </Text>
              <Text c="gray" size="sm">
                {getGivenTime(transaction.created_at)}
              </Text>
            </Group>
          </Group>
        </Table.Td>
      </Table.Tr>
    );
  });

  const {
    TotalPages: TotalStockPages,
    fromItemsIndex: stockFromItemsIndex,
    toItemsIndex: stockToItemsIndex,
  } = calculatePageItems(
    stockPage,
    filteredAllIngredients?.length ?? 0,
    pagedIngredients?.length ?? 0,
    itemsPerPage,
  );

  const {
    TotalPages: TotalTransactionPages,
    fromItemsIndex: transactionFromItemsIndex,
    toItemsIndex: transactionToItemsIndex,
  } = calculatePageItems(
    transactionPage,
    transactions?.count ?? 0,
    transactions?.results.length ?? 0,
    10,
  );

  return isAllIngredientsPending ? (
    <SkeletonLoading />
  ) : (
    <Stack gap="lg">
      <Group justify="space-between" align="flex-end">
        <Stack gap={0}>
          <Text size="xl" fw={600}>
            Склад
          </Text>
          <Text size="sm" c="gray">
            {ingredients?.count} ингредиентов · требуют внимания{" "}
            {lowIngredients.length}
          </Text>
        </Stack>

        <CreateIngredientButton />
      </Group>

      <Group
        justify={`${activePageTab === "stock" ? "space-between" : "flex-end"}`}
      >
        {activePageTab === "stock" && (
          <TextInput
            placeholder="Найти ингредиент"
            w={300}
            leftSection={<IconSearch size={16} />}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setStockPage(1);
              closeDrawer();
              setSelectedIngredientId(null);
            }}
          />
        )}

        <Group>
          {activePageTab === "stock" && (
            <Tabs
              color="white"
              bg="gray.1"
              p={4}
              bdrs="sm"
              variant="pills"
              value={activeTab}
              onChange={(tab) => {
                if (tab) {
                  setActiveTab(tab as IngredientTabs);
                  setStockPage(1);
                  closeDrawer();
                  setSelectedIngredientId(null);
                }
              }}
            >
              <Tabs.List>
                <Tabs.Tab value="all" fw={500} c="dark" px="xs">
                  Все
                </Tabs.Tab>

                <Tabs.Tab value="normal" fw={500} c="dark" px="xs">
                  Норма
                </Tabs.Tab>

                <Tabs.Tab value="low" fw={500} c="dark" px="xs">
                  Мало
                </Tabs.Tab>

                <Tabs.Tab value="out" fw={500} c="dark" px="xs">
                  Нет
                </Tabs.Tab>
              </Tabs.List>
            </Tabs>
          )}

          <Tabs
            color="white"
            bg="gray.1"
            p={4}
            bdrs="sm"
            variant="pills"
            value={activePageTab}
            onChange={(tab) => {
              setActivePageTab(tab as PageTabs);
              closeDrawer();
              setTransactionPage(1);
              setStockPage(1);
              setSelectedIngredientId(null);
            }}
          >
            <Tabs.List>
              <Tabs.Tab value="stock" fw={500} c="dark" px="xs">
                Остатки
              </Tabs.Tab>

              <Tabs.Tab value="transactions" fw={500} c="dark" px="xs">
                История
              </Tabs.Tab>
            </Tabs.List>
          </Tabs>
        </Group>
      </Group>

      {activePageTab === "stock" ? (
        <Grid>
          <Grid.Col span={{ base: 12, lg: 8.5 }}>
            <InfoTable
              emptyStateIcon={<IconBuildingWarehouse color="gray" size={24} />}
              emptyStateText={
                allIngredients?.length === 0
                  ? "Ингредиентов пока нет"
                  : filteredAllIngredients?.length === 0
                    ? "Ничего не найдено"
                    : "Ингредиентов нет"
              }
              emptyStateDescription={
                allIngredients?.length === 0
                  ? "Добавьте ингредиенты, затем свяжите их с блюдами в рецептах меню."
                  : ""
              }
              emptyStateButton={
                allIngredients?.length === 0 && <CreateIngredientButton />
              }
              bodyRows={stockTableBodyRows}
              headerRowsArray={IngredientsTableHeaderData}
              currentPage={stockPage}
              fromItems={stockFromItemsIndex}
              toItems={stockToItemsIndex}
              totalPages={TotalStockPages}
              totalItems={filteredAllIngredients?.length ?? 0}
              onPageChange={(newPage) => {
                setStockPage(newPage);
                closeDrawer();
                setSelectedIngredientId(null);
              }}
              isContentLoading={isAllIngredientsPending}
              tableHeight={500}
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, lg: 3.5 }}>
            <DetailDrawer
              EmptyStateIcon={IconBuildingWarehouse}
              emptyStateText="Выберите ингредиент, чтобы увидеть остаток и действия"
              isDrawerOpen={drawerOpened}
              onDrawerClose={closeDrawer}
              content={
                selectedIngredient && (
                  <Stack gap={0}>
                    <Group
                      p="md"
                      justify="space-between"
                      className="border-b border-gray-200"
                    >
                      <Group>
                        <Text size="md" fw={600}>
                          {selectedIngredient.name}
                        </Text>
                      </Group>

                      <Group>
                        {selectedIngStockStatus === "low" ? (
                          <Badge
                            color="gray.4"
                            c="dark"
                            variant="outline"
                            leftSection={
                              <div className="w-1.5 h-1.5 bg-[#fab005] rounded-full"></div>
                            }
                          >
                            <Text fw={500} tt={"capitalize"} size="xs">
                              Мало
                            </Text>
                          </Badge>
                        ) : selectedIngStockStatus === "out" ? (
                          <Badge
                            color="gray.4"
                            c="dark"
                            variant="outline"
                            leftSection={
                              <div className="w-1.5 h-1.5 bg-[#fa5252] rounded-full"></div>
                            }
                          >
                            <Text fw={500} tt={"capitalize"} size="xs">
                              Нет
                            </Text>
                          </Badge>
                        ) : (
                          <Badge
                            color="gray.4"
                            c="dark"
                            variant="outline"
                            leftSection={
                              <div className="w-1.5 h-1.5 bg-[#40c057] rounded-full"></div>
                            }
                          >
                            <Text fw={500} tt={"capitalize"} size="xs">
                              Норма
                            </Text>
                          </Badge>
                        )}

                        {isLgScreen && (
                          <ActionIcon
                            variant="transparent"
                            c="gray"
                            size="lg"
                            className="hover:bg-gray-100!"
                            onClick={() => {
                              closeDrawer();
                              setSelectedIngredientId(null);
                            }}
                          >
                            <IconX size={16} />
                          </ActionIcon>
                        )}
                      </Group>
                    </Group>

                    <Stack gap={5} p="md" className="border-b border-gray-200">
                      <Text size="xs" c="gray">
                        Остаток на складе
                      </Text>

                      <Group gap={5} align="flex-end">
                        <Text
                          fw={600}
                          c={selectedStockLook?.textColor}
                          className="text-3xl!"
                        >
                          {formatStock(selectedIngredient.current_stock)}
                        </Text>

                        <Text c="gray">
                          {selectedIngredient.unit === "kg" ? "кг" : "л"}
                        </Text>

                        <Progress
                          value={selectedIngProgressValue}
                          color={selectedStockLook?.color}
                          w="100%"
                          size={4}
                        />

                        {selectedIngMinStock > 0 ? (
                          <Text c="gray" size="xs">
                            Минимум: {formatStock(selectedIngredient.min_stock)}{" "}
                            {selectedIngredient.unit === "kg" ? "кг" : "л"}
                          </Text>
                        ) : (
                          <Text c="gray" size="xs">
                            Минимальный остаток не задан
                          </Text>
                        )}
                      </Group>
                    </Stack>
                  </Stack>
                )
              }
              actions={
                selectedIngredient && (
                  <Stack p="md" gap="xs">
                    <StockInButton ingredient={selectedIngredient} />

                    <StockOutButton ingredient={selectedIngredient} />

                    <Group gap={10}>
                      <UpdateIngredientButton oldData={selectedIngredient} />

                      <DeleteIngredientButton
                        ingredient={selectedIngredient}
                        afterDelete={() => {
                          closeDrawer();
                          setSelectedIngredientId(null);
                          setStockPage(1);
                        }}
                      />
                    </Group>
                  </Stack>
                )
              }
            />
          </Grid.Col>
        </Grid>
      ) : (
        <InfoTable
          emptyStateIcon={<IconHistory color="gray" size={24} />}
          emptyStateText="Операций нет"
          tableHeight={500}
          currentPage={transactionPage}
          isContentLoading={isTransactionsPending}
          fromItems={transactionFromItemsIndex}
          toItems={transactionToItemsIndex}
          totalPages={TotalTransactionPages}
          totalItems={transactions?.count ?? 0}
          onPageChange={(newPage) => {
            setTransactionPage(newPage);
          }}
          bodyRows={transactionTabeBodyRows}
          tableHighlight={false}
        />
      )}
    </Stack>
  );
};
