import {
  AppShell,
  Avatar,
  Burger,
  Button,
  Group,
  NavLink,
  Stack,
  Text
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconLogout } from "@tabler/icons-react";
import { NavLink as RouterNavLink, Outlet, useLocation } from "react-router-dom";
import { adminNavItems } from "../config.js";

export default function AdminLayout({ user, onLogout, siteSettings }) {
  const [opened, { close, toggle }] = useDisclosure(false);
  const location = useLocation();
  const currentPage = adminNavItems.find((item) => location.pathname.startsWith(item.to)) || adminNavItems[0];
  const siteName = siteSettings?.siteName || "站点";
  const companyName = siteSettings?.companyName || `${siteName} CMS`;

  return (
    <div className="admin-root">
      <AppShell
        className="admin-app-shell"
        header={{ height: 48 }}
        navbar={{ breakpoint: "sm", collapsed: { mobile: !opened }, width: 256 }}
        padding="sm"
      >
        <AppShell.Header className="admin-header-bar">
          <Group h="100%" justify="space-between" px="lg">
            <Group gap="md">
              <Burger hiddenFrom="sm" onClick={toggle} opened={opened} size="sm" />
              <Stack className="admin-header-title" gap={0}>
                <Text c="#111827" fw={700} size="sm">
                  {siteName} 内容中台
                </Text>
                <Text c="#6b7280" fw={500} size="xs">
                  {currentPage.label}
                </Text>
              </Stack>
            </Group>

            <Group gap="sm">
              <div className="admin-user-pill">
                <Avatar color="blue" radius="xl" size="sm">
                  {(user?.name || user?.username || "A").slice(0, 1)}
                </Avatar>
                <Stack gap={0}>
                  <Text c="#111827" fw={600} size="sm">
                    {user?.name || user?.username || "管理员"}
                  </Text>
                  <Text c="#6b7280" size="xs">
                    {user?.role || "super_admin"}
                  </Text>
                </Stack>
              </div>
            </Group>
          </Group>
        </AppShell.Header>

        <AppShell.Navbar className="admin-sidebar-shell" p="md">
          <Stack h="100%" justify="space-between">
            <Stack gap="md">
              <div className="admin-brand-block">
                <div className="admin-brand-mark">VR</div>
                <div>
                  <Text c="white" fw={700} size="sm">
                    {siteName} CMS
                  </Text>
                  <Text className="admin-brand-note" size="xs">
                    {companyName}
                  </Text>
                </div>
              </div>

              <Stack gap={6}>
                {adminNavItems.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    active={location.pathname.startsWith(to)}
                    className="admin-side-link"
                    component={RouterNavLink}
                    key={to}
                    label={label}
                    leftSection={<Icon size={18} stroke={1.8} />}
                    onClick={close}
                    to={to}
                  />
                ))}
              </Stack>
            </Stack>

            <Stack gap="sm">
              <Text className="admin-sidebar-caption" size="xs">
                Node.js / SQLite / 独立登录
              </Text>
              <Button
                className="admin-logout-btn"
                color="gray"
                justify="flex-start"
                leftSection={<IconLogout size={16} />}
                onClick={onLogout}
                variant="transparent"
              >
                退出登录
              </Button>
            </Stack>
          </Stack>
        </AppShell.Navbar>

        <AppShell.Main className="admin-main-area">
          <div className={`admin-page-shell ${location.pathname === "/admin/content" ? "admin-page-shell--content" : ""}`}>
            <Outlet />
          </div>
        </AppShell.Main>
      </AppShell>
    </div>
  );
}
