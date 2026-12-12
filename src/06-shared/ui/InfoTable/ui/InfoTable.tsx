import {
  Group,
  Pagination,
  ScrollArea,
  Skeleton,
  Stack,
  Table,
  Text,
} from "@mantine/core";
import type { InfoTableProps } from "../model/types";
import { useMediaQuery } from "@mantine/hooks";

export const InfoTable = ({
  bodyRows,
  headerRowsArray,
  fromItems,
  toItems,
  totalItems,
  totalPages,
  currentPage,
  onPageChange,
  isContentLoading,
  emptyStateIcon,
  emptyStateText,
  emptyStateDescription,
  emptyStateButton,
  tableHeight,
  tableHighlight = true
}: InfoTableProps) => {
  const isLgScreen = useMediaQuery("(min-width: 1200px)");
  return (
    <>
      {!isLgScreen && totalPages > 1 && (
        <Group
          justify="space-between"
          p={"md"}
          className="border-t border-gray-100 sticky bottom-0 z-10 bg-white"
          mb={"md"}
        >
          <Text size="xs" c={"gray"}>
            <span>{fromItems}</span>-<span>{toItems}</span> из {totalItems}
          </Text>

          <Pagination.Root
            total={totalPages}
            value={currentPage}
            onChange={onPageChange}
          >
            <Group>
              <Pagination.Previous />
              <Text size="xs">
                {currentPage} / {totalPages}
              </Text>
              <Pagination.Next />
            </Group>
          </Pagination.Root>
        </Group>
      )}
      
      <ScrollArea
        scrollbarSize={5}
        bdrs={"md"}
        bg={"white"}
        className="overflow-hidden border border-[#e9ecef]"
      >
        <Stack
          gap={0}
          justify="space-between"
          h={tableHeight ? tableHeight : 400}
        >
          <Table
            miw={650}
            highlightOnHover={tableHighlight}
            bg={"white"}
            verticalSpacing={"sm"}
            horizontalSpacing={"lg"}
            className="rounded-lg"
            stickyHeader
          >
            <Table.Thead>
              <Table.Tr>
                {headerRowsArray?.map((col) => (
                  <Table.Th key={col.id}>
                    <Text size="xs" fw={600} c={"gray.7"}>
                      {col.title}
                    </Text>
                  </Table.Th>
                ))}
              </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
              {isContentLoading ? (
                <>
                  <Table.Tr>
                    <Table.Td>
                      <Group>
                        <Skeleton h={40} w={40} radius="xl" />
                        <Skeleton w={150} h={20} />
                      </Group>
                    </Table.Td>

                    <Table.Td>
                      <Skeleton w={70} h={20} />
                    </Table.Td>

                    <Table.Td>
                      <Skeleton w={70} h={20} />
                    </Table.Td>

                    <Table.Td>
                      <Skeleton w={70} h={20} />
                    </Table.Td>

                    <Table.Td>
                      <Skeleton w={70} h={20} />
                    </Table.Td>
                  </Table.Tr>

                  <Table.Tr>
                    <Table.Td>
                      <Group>
                        <Skeleton h={40} w={40} radius="xl" />
                        <Skeleton w={150} h={20} />
                      </Group>
                    </Table.Td>

                    <Table.Td>
                      <Skeleton w={70} h={20} />
                    </Table.Td>

                    <Table.Td>
                      <Skeleton w={70} h={20} />
                    </Table.Td>

                    <Table.Td>
                      <Skeleton w={70} h={20} />
                    </Table.Td>

                    <Table.Td>
                      <Skeleton w={70} h={20} />
                    </Table.Td>
                  </Table.Tr>
                </>
              ) : (bodyRows)}
            </Table.Tbody>
          </Table>

          {!isContentLoading && totalItems === 0 && (
            <Stack
              gap={8}
              align="center"
              justify="center"
              h={tableHeight ? tableHeight : 400}
            >
              {emptyStateIcon}
              <Text c="gray" fw={600}>
                {emptyStateText}
              </Text>
              <Text c="gray" ta="center" size="sm" fw={500}>
                {emptyStateDescription}
              </Text>
              {emptyStateButton}
            </Stack>
          )}

          {isLgScreen && totalPages > 1 && (
            <Group
              justify="space-between"
              p={"md"}
              className="border-t border-gray-100 sticky bottom-0 z-10 bg-white"
            >
              <Text size="xs" c={"gray"}>
                <span>{fromItems}</span>-<span>{toItems}</span> из {totalItems}
              </Text>

              <Pagination.Root
                total={totalPages}
                value={currentPage}
                onChange={onPageChange}
              >
                <Group>
                  <Pagination.Previous />
                  <Text size="xs">
                    {currentPage} / {totalPages}
                  </Text>
                  <Pagination.Next />
                </Group>
              </Pagination.Root>
            </Group>
          )}
        </Stack>
      </ScrollArea>
    </>
  );
};
