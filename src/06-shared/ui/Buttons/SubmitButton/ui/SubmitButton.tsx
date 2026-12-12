import { Button } from "@mantine/core"
import type { ReactNode } from "react"

interface ChangeButtonProps {
  children: ReactNode;
  leftSection?: ReactNode;
  isSubmitLoading: boolean;
  isDisabled?: boolean;
  isRedButton?: boolean;
}

export const SubmitButton = ({ children, isSubmitLoading, isDisabled, leftSection, isRedButton } : ChangeButtonProps) => {
  return (
    <Button
      type="submit"
      color={`${isRedButton ? "red.7" : "teal.7"}`}
      size="sm"
      loading={isSubmitLoading}
      disabled={isDisabled}
      leftSection={leftSection}
    >
      {children}
    </Button>
  )
}
