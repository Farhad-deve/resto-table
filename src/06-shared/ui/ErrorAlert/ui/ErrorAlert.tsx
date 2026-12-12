import { Alert, Group, Text } from "@mantine/core";
import { AlertCircle } from "lucide-react";

interface ErrorAlertProps {
  message: string;
}

export const ErrorAlert = ({ message }: ErrorAlertProps) => {
  return (
    <Alert variant="light" color="red">
      <Group gap={10}>
        <AlertCircle size={16} color="#C92A2A" />
        <Text c={"#C92A2A"} fw={500} size="sm">
          {message}
        </Text>
      </Group>
    </Alert>
  );
};
