import { createTheme, Input, Select } from "@mantine/core";

export const theme = createTheme({
    primaryColor: "teal",
    fontFamily: "Onest, sans-serif",
    headings: {
        fontWeight: "600",
        sizes: {
            h1: { fontSize: "1.5rem" },
            h2: { fontSize: "1.375rem" },
            h3: { fontSize: "1rem" }
        }
    },
    radius: {
        xs: "0.25rem",
        sm: "0.6rem",
        md: "12px",
        lg: "16px",
    },
    defaultRadius: "sm",
    components: {
    Input: Input.extend({
      classNames: { input: "app-input" }
    }),
    Select: Select.extend({
      defaultProps: {
        comboboxProps: {
          shadow: "lg"
        }
      }
    })
  },
})