import { SkeletonLoading } from "@/03-widgets/SkeletonLoading";
import {
  formatStock,
  getIngredientsStockStatus,
  getSuggestedQuantity,
  getTransactionKind,
  transactionLook,
  useAllIngredients,
  useTransactions,
} from "@/05-entities/ingredients";
import { useMe, useMyRestaurantId } from "@/05-entities/user";
import { getDayState, getGivenTime, getTodayDate } from "@/06-shared/utils";
import { Button, Card, ColorSwatch, Grid, Group, Stack, Table, Text, ThemeIcon, Title } from "@mantine/core";
import {
  IconPackage,
  IconAlertTriangle,
  IconCircleDashedX,
  IconHistory,
  IconArrowDownToArc,
} from "@tabler/icons-react";
import { useNavigate } from "react-router";

export const StorageReviewPage = () => {
  const { data: user } = useMe();
  const restId = useMyRestaurantId();
  const { data: allIngredients, isPending: isAllIngredientsPending } = useAllIngredients(restId);
  const { data: transactions, isPending: isTransactionsPending } =
    useTransactions(restId, {
      page: 1,
      page_size: 100,
    });
  const { data: todaysTransactions } = useTransactions(restId, {
    date: getTodayDate(),
  })
  const navigate = useNavigate();
  const todaysDate = new Date().toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const lowIngredients = allIngredients?.filter((i) => getIngredientsStockStatus(i) === "low") ?? [];
  const outIngredients = allIngredients?.filter((i) => getIngredientsStockStatus(i) === "out") ?? [];
  const todaysTransactionsCount = todaysTransactions?.count ?? 0;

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
  
  const transactionTableBodyRows = transactions?.results.slice(0, 7).map((transaction) => {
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
              <Text textWrap="nowrap" size="sm" fw={600}>
                {ing?.ingredientName}
              </Text>

              <Text c="gray" size="xs">
                {transaction.reason}
              </Text>
            </Stack>
          </Group>
        </Table.Td>
  
        <Table.Td>
          <Group wrap="nowrap" justify="space-between">
            <Text textWrap="nowrap" size="sm" c={TranLook.textIconColor} fw={600}>
              {transactionKind === "in" ? "+" : "-"}
              {formatStock(transaction.quantity)} {ing?.ingredientUnit}
            </Text>

            <Text c="gray" size="sm">
              {getGivenTime(transaction.created_at)}
            </Text>
          </Group>
        </Table.Td>
      </Table.Tr>
    );
  });

  const isAnyRequestPending = isAllIngredientsPending || isTransactionsPending;

  return (
    <Stack>
      <Stack gap={0}>
        <Text size="xl" fw={600}>
          {getDayState()}, {user?.first_name}
        </Text>
        <Group c="gray" gap={5}>
          <Text size="sm">
            Склад «{user?.restaurant?.name}» ·{" "}
            {todaysDate}
          </Text>
        </Group>
      </Stack>

      {isAnyRequestPending ? (
        <SkeletonLoading />
      ) : (
        <Stack>
          <Grid>
            <Grid.Col span={{ base: 12, xs: 6, md: 3 }}>
              <Card
                withBorder
                h="100%"
                onClick={() => navigate("/storage/remains")}
                className="cursor-pointer hover:border-gray-300!"
              >
                <Stack>
                  <Group wrap="nowrap" gap={10}>
                    <IconPackage size={16} />
                    <Text fw={500} c="gray" size="sm">
                      Позиций на складе
                    </Text>
                  </Group>
                  <Title>{allIngredients?.length}</Title>
                </Stack>
              </Card>
            </Grid.Col>

            <Grid.Col span={{ base: 12, xs: 6, md: 3 }}>
              <Card
                withBorder
                h="100%"
                onClick={() => navigate("/storage/remains")}
                className="cursor-pointer hover:border-gray-300!"
              >
                <Stack>
                  <Group wrap="nowrap" gap={10}>
                    <IconAlertTriangle color="#e67700" size={16} />
                    <Text fw={500} c="#e67700" size="sm">
                      Заканчиваются
                    </Text>
                  </Group>
                  <Title c="#e67700">{lowIngredients.length ?? 0}</Title>
                </Stack>
              </Card>
            </Grid.Col>

            <Grid.Col span={{ base: 12, xs: 6, md: 3 }}>
              <Card
                withBorder
                h="100%"
                onClick={() => navigate("/storage/remains")}
                className="cursor-pointer hover:border-gray-300!"
              >
                <Stack>
                  <Group wrap="nowrap" gap={10}>
                    <IconCircleDashedX size={16} color="#c92a2a" />
                    <Text c="gray" fw={500} size="xs">
                      Нет в наличии
                    </Text>
                  </Group>
                  <Title c="#c92a2a">{outIngredients.length ?? 0}</Title>
                </Stack>
              </Card>
            </Grid.Col>

            <Grid.Col span={{ base: 12, xs: 6, md: 3 }}>
              <Card
                withBorder
                h="100%"
                onClick={() => navigate("/storage/remains")}
                className="cursor-pointer hover:border-gray-300!"
              >
                <Stack>
                  <Group wrap="nowrap" gap={10}>
                    <IconHistory size={16} />
                    <Text fw={500} size="xs" c="gray">
                      Операций сегодня
                    </Text>
                  </Group>
                  <Title>{todaysTransactionsCount}</Title>
                </Stack>
              </Card>
            </Grid.Col>
          </Grid>

          <Grid>
            <Grid.Col span={{ base: 12, lg: 6 }}>
              <Card withBorder p={0}>
                <Group justify="space-between" p="sm" className="border-b! border-gray-200!">
                  <Stack gap={0}>
                    <Text fw={600} size="sm">
                      Нужно заказать
                    </Text>
                    <Text size="xs" c="gray">
                      Остаток ниже минимума · предложено до 2× минимума
                    </Text>
                  </Stack>

                  {lowIngredients.length > 0 && (
                    <Button onClick={() => navigate("/storage/stock-in?prefill=needed")} size="xs" color="teal.8" leftSection={<IconArrowDownToArc size={14} />}>
                      Всё в приход
                    </Button>
                  )}
                </Group>

                {lowIngredients.length || outIngredients.length > 0 ? (
                  <Table.ScrollContainer h={355} minWidth={550} scrollAreaProps={{ scrollbarSize: 4 }}>
                    <Table>
                      <Table.Tbody>
                        {outIngredients.map((i) => (
                          <Table.Tr key={i.id}>
                            <Table.Td>
                              <Group justify="space-between" p={5}>
                                <Group gap={10}>
                                  <ColorSwatch color="#fa5252" size={8} withShadow={false} />
                                  <Text fw={600} size="xs">{i.name}</Text>
                                </Group>

                                {i.min_stock === "0.000" ? (
                                  <Text fw={500} c="#c92a2a" size="xs">
                                    {formatStock(i.current_stock)} {i.unit === "kg" ? "кг" : "л"}
                                  </Text>
                                ) : (
                                  <Group gap="xl">
                                    <Text fw={500} c="#c92a2a" size="xs">
                                      {formatStock(i.current_stock)} / {formatStock(i.min_stock)} {i.unit === "kg" ? "кг" : "л"}
                                    </Text>
                                    <Text size="xs" fw={500}>+{formatStock(getSuggestedQuantity(i))} {i.unit === "kg" ? "кг" : "л"}</Text>
                                  </Group>
                                )}
                              </Group>
                            </Table.Td>
                          </Table.Tr>
                        ))}

                        {lowIngredients.map((i) => (
                          <Table.Tr key={i.id} className="border-b! border-b-gray-200!">
                            <Table.Td>
                              <Group justify="space-between" p={5}>
                                <Group gap={10}>
                                  <ColorSwatch color="#fab005" size={8} withShadow={false} />
                                  <Text fw={600} size="xs">{i.name}</Text>
                                </Group>

                                <Group justify="flex-end" gap="xl">
                                  <Text fw={500} c="#e67700" size="xs">
                                    {formatStock(i.current_stock)} / {formatStock(i.min_stock)} {i.unit === "kg" ? "кг" : "л"}
                                  </Text>

                                  <Text fw={500} size="xs">
                                    +{formatStock(getSuggestedQuantity(i))} {i.unit === "kg" ? "кг" : "л"}
                                  </Text>
                                </Group>
                              </Group>
                            </Table.Td>
                          </Table.Tr>
                        ))}
                      </Table.Tbody>
                    </Table>
                  </Table.ScrollContainer>
                ) : (
                  <Group h={355} justify="center" align="center">
                    <Text c="gray" size="sm">Заказывать пока нечего</Text>
                  </Group>
                )}
              </Card>
            </Grid.Col>

            <Grid.Col span={{ base: 12, lg: 6 }}>
              <Card withBorder p={0}>
                <Group justify="space-between" p="sm" className="border-b! border-gray-200!">
                  <Text fw={600} size="sm">
                    Последние операции
                  </Text>
                  
                  <Button variant="transparent" onClick={() => navigate("/storage/remains?tab=transactions")} size="xs" color="teal.8">
                    Вся история
                  </Button>
                </Group>

                {transactions?.count === 0 ? (
                  <Group h={330} justify="center" align="center">
                    <Text c="gray" size="sm">Операций пока нет</Text>
                  </Group>
                ) : (
                  <Table>
                    <Table.Tbody>
                      {transactionTableBodyRows}
                    </Table.Tbody>
                  </Table>
                )}
              </Card>
            </Grid.Col>
          </Grid>
        </Stack>
      )}
    </Stack>
  );
};
