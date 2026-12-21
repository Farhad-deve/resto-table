import { IconAlertCircle } from "@tabler/icons-react";
import { Alert, Group, Text } from "@mantine/core";


interface ErrorAlertProps {
  message: string;
}

export const ErrorAlert = ({ message }: ErrorAlertProps) => {
  return (
    <Alert variant="light" color="red">
      <Group gap={10}>
        <IconAlertCircle size={16} color="#C92A2A" />
        <Text c={"#C92A2A"} fw={500} size="sm">
          {message}
        </Text>
      </Group>
    </Alert>
  );
};
