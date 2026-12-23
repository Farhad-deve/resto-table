import { formatStock, getIngredientsStockStatus, getSuggestedQuantity, useAllIngredients, useIngredientStockInMany, type Ingredient } from "@/05-entities/ingredients";
import { useMyRestaurantId } from "@/05-entities/user";
import { getErrorMessage, sanitizeDecimalInput } from "@/06-shared/utils";
import {
  ActionIcon,
  Button,
  Card,
  Center,
  Group,
  Select,
  Stack,
  Table,
  Text,
  TextInput,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { IconCheck, IconPlus, IconSearch, IconX } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { toast } from "react-toastify";

interface StockInItem extends Ingredient {
  quantity: string;
  becomes: string;
}

export const StorageStockInPage = () => {
  const [selectedIngredientId, setSelectedIngredientId] = useState<number | null>(null);
  const [quantity, setQuantity] = useState<string>("");
  const [supplier, setSupplier] = useState<string>("");
  const [invoice, setInvoice] = useState<string>("");
  const [addedItems, setAddedItems] = useState<StockInItem[]>([]);
  const isLgScreen = useMediaQuery("(min-width: 1200px)");
  const restId = useMyRestaurantId();
  const { data: allIngredients, isPending: isAllIngredientsPending } = useAllIngredients(restId);
  const {
    mutate: stockInMany,
    isPending: isStockInManyPending,
  } = useIngredientStockInMany();
  const [searchParams] = useSearchParams();
  const shouldPrefill = searchParams.get("prefill") === "needed";
  const didPrefill = useRef(false);

  useEffect(() => {
    if (!shouldPrefill || didPrefill.current || !allIngredients) return;

    didPrefill.current = true;

    const prefilled = allIngredients
      .filter((i) => ["low", "out"].includes(getIngredientsStockStatus(i)))
      .map((i) => {
        const quantity = getSuggestedQuantity(i);
        return Number(quantity) > 0
          ? {
              ...i,
              quantity,
              becomes: String(Number(i.current_stock) + Number(quantity)),
            }
          : null;
      })
      .filter((i): i is NonNullable<typeof i> => i !== null);

      setAddedItems(prefilled);
  }, [shouldPrefill, allIngredients]);

  const addedIngredients = new Set(addedItems.map((i) => i.id));

  const ingredientOptions =
    allIngredients
    ?.filter((i) => !addedIngredients.has(i.id))
    .map((i) => ({
      value: String(i.id),
      label: i.name,
    })) ?? [];

  const selectedIngredient = allIngredients?.find((i) => i.id === selectedIngredientId) ?? null;

  const quantityNumber = Number(quantity);
  const isQuantityValid =
    quantityNumber > 0 &&
    /^(([0-9]+)(\.[0-9]+)?)$/.test(quantity);

  const canAdd = selectedIngredient !== null && isQuantityValid;

  const handleAdd = () => {
    if (!canAdd || !selectedIngredient) return;
    const current = Number(selectedIngredient.current_stock);
    const becoming = String(current + quantityNumber);

    setAddedItems((prev) => [...prev, { ...selectedIngredient, quantity, becomes: becoming }]);
    setSelectedIngredientId(null);
    setQuantity("");
  };

  const supplierText = supplier.trim();
  const invoiceText = invoice.trim();

  const collectedReason = supplierText || invoiceText
    ? ["Поступление", supplierText, invoiceText].filter(Boolean).join(" • ")
    : undefined;
  
  const collectedItems = addedItems.map((item) => ({
    id: item.id,
    quantity: item.quantity
  }));

  return (
    <Stack>
      <Stack gap={0}>
        <Text size="xl" fw={600}>
          Приход товара
        </Text>
        <Text size="sm" c="gray">
          Добавьте позиции из накладной. Остатки обновятся после проведения.
        </Text>
      </Stack>

      <Card withBorder p={0} mih={550} bg="#f8f9fa">
        <Stack justify="space-between" mih={550} gap={0}>
          <Stack gap={0}>
            <Group p="md" bg="white" className="border-b! border-b-gray-200!">
              <TextInput
                flex={1}
                label="Поставщик"
                placeholder="Название поставщика"
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
              />
              <TextInput
                flex={1}
                label="№ накладной"
                placeholder="необязательно"
                value={invoice}
                onChange={(e) => setInvoice(e.target.value)}
              />
            </Group>
          </Stack>

          {addedItems.length === 0 ? (
            <Center h={310} bg="white">
              <Text c="gray" size="sm">
                Начните добавить ингредиенты.
              </Text>
            </Center>
          ) : (
            <Table.ScrollContainer scrollAreaProps={{ scrollbarSize: "4px", type: "always" }} mih={310} maxHeight={310} minWidth={550}>
              <Table stickyHeader verticalSpacing={10}>
                <Table.Thead bg="white">
                  <Table.Tr>
                    <Table.Th px="md">
                      <Text size="xs" fw={500}>
                        Ингредиент
                      </Text>
                    </Table.Th>

                    <Table.Th px="md">
                      <Text size="xs" fw={500}>
                        Сейчас
                      </Text>
                    </Table.Th>

                    <Table.Th px="md">
                      <Text size="xs" fw={500}>
                        Приход
                      </Text>
                    </Table.Th>

                    <Table.Th px="md">
                      <Text size="xs" fw={500}>
                        Будет
                      </Text>
                    </Table.Th>

                    <Table.Th></Table.Th>
                  </Table.Tr>
                </Table.Thead>

                <Table.Tbody>
                  {addedItems.map((item) => (
                    <Table.Tr key={item.id} bg="white" className="border-b! border-b-gray-200!">
                      <Table.Td px="md">
                        <Text fw={500} size="sm">
                          {item.name}
                        </Text>
                      </Table.Td>

                      <Table.Td>
                        <Text c="gray" size="sm">
                          {formatStock(item.current_stock)} {item.unit === "kg" ? "кг" : "л"}
                        </Text>
                      </Table.Td>

                      <Table.Td>
                        <Group wrap="nowrap" gap={3} align="flex-end">
                          <Text size="sm" fw={500}>
                            {formatStock(item.quantity)}
                          </Text>
                          <Text size="xs" c="gray">
                            {item.unit === "kg" ? "кг" : "л"}
                          </Text>
                        </Group>
                      </Table.Td>

                      <Table.Td>
                        <Text c="#2b8a3e" fw={500} size="sm">
                          {formatStock(item.becomes)} {item.unit === "kg" ? "кг" : "л"}
                        </Text>
                      </Table.Td>

                      <Table.Td>
                        <Group justify="flex-end">
                          <ActionIcon
                            size="lg"
                            variant="transparent"
                            color="gray.6"
                            className="hover:bg-gray-100!"
                            aria-label="Убрать ингредиент"
                            disabled={isStockInManyPending}
                            onClick={() => {
                              setAddedItems((prev) => prev.filter((added) => added.id !== item.id));
                            }}
                          >
                            <IconX size={18} />
                          </ActionIcon>
                        </Group>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
          )}

          <Stack gap={0}>
            <Stack p="md" bg="white" gap={2} className="border-t! border-t-gray-200!">
              <Group
                gap={10}
                justify="space-between"
                bg="white"
              >
                <Select
                  leftSection={<IconSearch size={16} />}
                  searchable
                  placeholder="Добавить ингредиент..."
                  flex={1}
                  data={ingredientOptions}
                  value={
                    selectedIngredientId === null
                      ? null
                      : String(selectedIngredientId)
                  }
                  onChange={(v) =>
                    setSelectedIngredientId(v === null ? null : Number(v))
                  }
                  miw={200}
                  disabled={isAllIngredientsPending || isStockInManyPending}
                  loading={isAllIngredientsPending}
                />
                <Group gap={10}>
                  <TextInput
                    flex={1}
                    placeholder="Введите количество"
                    rightSection={selectedIngredient?.unit === "kg" ? "кг" : selectedIngredient?.unit === "l" ? "л" : "-"}
                    inputMode="numeric"
                    disabled={isStockInManyPending}
                    value={quantity}
                    onChange={(e) => {
                      const sanitized = sanitizeDecimalInput(e.target.value);
                      if (sanitized === null) return;
                      setQuantity(sanitized);
                    }}
                  />

                  {isLgScreen ? (
                    <Button color="teal.8" leftSection={<IconPlus size={18} />} disabled={!canAdd} onClick={handleAdd}>
                      Добавить
                    </Button>
                  ) : (
                    <ActionIcon color="teal.8" size="lg" disabled={!canAdd} aria-label="Добавить" onClick={handleAdd}>
                      <IconPlus size={18} />
                    </ActionIcon>
                  )}
                </Group>
              </Group>

              <Text c="gray" size="xs">Выберите ингредиент и введите количество больше нуля чтобы добавить.</Text>
            </Stack>

            <Group
              p="md"
              justify="space-between"
              className="border-t! border-t-gray-200!"
            >
              {addedItems.length === 0 ? (
                <Text size="sm">Позиций пока нет</Text>
              ) : (
                <Text size="sm">Позиций: {addedItems.length}</Text>
              )}

              <Group gap={10}>
                <Button variant="outline" color="gray.6" bg="white"
                  disabled={addedItems.length === 0 || isStockInManyPending}
                  onClick={() => {
                    setAddedItems([]);
                    setSelectedIngredientId(null);
                    setQuantity("");
                    setSupplier("");
                    setInvoice("");
                  }}
                >
                  Очистить все
                </Button>
                <Button
                  leftSection={<IconCheck size={16} />}
                  color="teal.8"
                  disabled={addedItems.length === 0 || isStockInManyPending}
                  loading={isStockInManyPending}
                  onClick={() => {
                    stockInMany({ items: collectedItems, reason: collectedReason }, {
                      onSuccess: () => {
                        toast.success(`Приход проведён · позиций: ${collectedItems.length}`)
                        setAddedItems([]);
                        setSelectedIngredientId(null);
                        setQuantity("");
                        setSupplier("");
                        setInvoice("");
                      },
                      onError: (error: unknown) => {
                        toast.error(getErrorMessage(error))
                      }
                    })
                  }}
                >
                  Провести приход
                </Button>
              </Group>
            </Group>
          </Stack>
        </Stack>
      </Card>
    </Stack>
  );
};
