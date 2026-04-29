import { createTheme } from "@mantine/core";

export const adminTheme = createTheme({
  fontFamily:
    '"Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif',
  headings: {
    fontFamily:
      '"Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif',
    fontWeight: "700"
  },
  primaryColor: "blue",
  defaultRadius: "md",
  cursorType: "pointer",
  colors: {
    blue: [
      "#eef5ff",
      "#d9e9ff",
      "#b3d0ff",
      "#85b2ff",
      "#5a97ff",
      "#3f86ff",
      "#2d78f6",
      "#1e66dd",
      "#1454b7",
      "#0d438f"
    ]
  },
  components: {
    Button: {
      defaultProps: {
        size: "sm",
        radius: "md"
      }
    },
    ActionIcon: {
      defaultProps: {
        radius: "md",
        size: "md",
        variant: "light"
      }
    },
    TextInput: {
      defaultProps: {
        size: "sm",
        radius: "md"
      }
    },
    PasswordInput: {
      defaultProps: {
        size: "sm",
        radius: "md"
      }
    },
    Textarea: {
      defaultProps: {
        size: "sm",
        radius: "md",
        autosize: true
      }
    },
    Select: {
      defaultProps: {
        size: "sm",
        radius: "md"
      }
    },
    NumberInput: {
      defaultProps: {
        size: "sm",
        radius: "md"
      }
    },
    TagsInput: {
      defaultProps: {
        size: "sm",
        radius: "md"
      }
    },
    Paper: {
      defaultProps: {
        radius: "xl",
        shadow: "xs",
        withBorder: true
      }
    },
    Table: {
      defaultProps: {
        highlightOnHover: true,
        striped: true,
        verticalSpacing: "sm",
        horizontalSpacing: "md"
      }
    },
    Badge: {
      defaultProps: {
        radius: "sm",
        variant: "light"
      }
    },
    Drawer: {
      defaultProps: {
        position: "right",
        overlayProps: { blur: 4, opacity: 0.22 }
      }
    },
    Modal: {
      defaultProps: {
        centered: true,
        overlayProps: { blur: 4, opacity: 0.2 }
      }
    }
  }
});
