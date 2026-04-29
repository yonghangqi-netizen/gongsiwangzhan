import { useEffect, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Group,
  Paper,
  ScrollArea,
  Skeleton,
  Stack,
  Table,
  Text
} from "@mantine/core";
import { IconAlertCircle, IconRefresh } from "@tabler/icons-react";
import AdminPageHeader from "../components/AdminPageHeader.jsx";
import { contentTypeLabels, formatDateTime, getLabel, statusLabels } from "../config.js";
import { apiRequest } from "../services/adminApi.js";

export default function DashboardPage() {
  const [state, setState] = useState({
    loading: true,
    error: "",
    data: null
  });

  async function loadData() {
    setState((current) => ({ ...current, loading: true, error: "" }));

    try {
      const data = await apiRequest("/api/admin/dashboard");
      setState({ loading: false, error: "", data });
    } catch (error) {
      setState((current) => ({ ...current, loading: false, error: error.message }));
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const { summary, byType, recentContents, storage } = state.data || {
    summary: {},
    byType: [],
    recentContents: [],
    storage: {}
  };

  const statItems = [
    { label: "内容", value: summary.contentTotal },
    { label: "已发布", value: summary.publishedTotal },
    { label: "推荐", value: summary.recommendedTotal },
    { label: "置顶", value: summary.pinnedTotal },
    { label: "导航", value: summary.navigationTotal },
    { label: "模板", value: summary.templateTotal }
  ];

  const typeSummary = byType.length
    ? byType
        .map((item) => `${getLabel(contentTypeLabels, item.type, item.type)} ${item.total}`)
        .join(" / ")
    : "内容类型 0";

  const storageSummary = storage.databaseFile || "api\\tmp\\site-admin.sqlite";

  return (
    <Stack gap="lg">
      <AdminPageHeader
        eyebrow="Dashboard"
        title="仪表盘"
        description="内容规模、更新动态与存储状态。"
        actions={
          <div className="admin-dashboard-actions">
            <div className="admin-dashboard-chipline">
              {statItems.map((item) => (
                <span className="admin-dashboard-outline" key={item.label}>
                  <em>{item.label}</em>
                  <strong>{item.value ?? 0}</strong>
                </span>
              ))}
            </div>

            <div className="admin-dashboard-chipline admin-dashboard-chipline--secondary">
              <span className="admin-dashboard-outline admin-dashboard-outline--info">
                <em>类型</em>
                <span>{typeSummary}</span>
              </span>
              <span className="admin-dashboard-outline admin-dashboard-outline--info">
                <em>存储</em>
                <span>{storageSummary}</span>
              </span>
              <Button leftSection={<IconRefresh size={16} />} onClick={loadData} variant="default">
                刷新
              </Button>
            </div>
          </div>
        }
      />

      {state.error ? (
        <Alert color="red" icon={<IconAlertCircle size={16} />} radius="lg" variant="light">
          {state.error}
        </Alert>
      ) : null}

      <Paper className="admin-surface" p="lg">
        <Group justify="space-between" mb="sm">
          <Text fw={700}>最近更新内容</Text>
          <Badge color="gray" variant="dot">
            最近 6 条
          </Badge>
        </Group>

        <ScrollArea>
          <Table miw={760}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>标题</Table.Th>
                <Table.Th>类型</Table.Th>
                <Table.Th>所属导航</Table.Th>
                <Table.Th>更新时间</Table.Th>
                <Table.Th>状态</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {state.loading && !state.data ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <Table.Tr key={index}>
                    <Table.Td colSpan={5}>
                      <Skeleton height={28} radius="md" />
                    </Table.Td>
                  </Table.Tr>
                ))
              ) : (
                recentContents.map((item) => (
                  <Table.Tr key={item.id}>
                    <Table.Td>
                      <Stack gap={2}>
                        <Text fw={600} size="sm">
                          {item.title}
                        </Text>
                        <Text c="dimmed" lineClamp={1} size="xs">
                          {item.subtitle || item.summary || "未填写摘要"}
                        </Text>
                      </Stack>
                    </Table.Td>
                    <Table.Td>{getLabel(contentTypeLabels, item.type, item.type)}</Table.Td>
                    <Table.Td>{item.navigationLabel || "-"}</Table.Td>
                    <Table.Td>{formatDateTime(item.updatedAt)}</Table.Td>
                    <Table.Td>
                      <Text c={item.status === "published" ? "teal.7" : "gray.6"} fw={600} size="sm">
                        {getLabel(statusLabels, item.status, item.status)}
                      </Text>
                    </Table.Td>
                  </Table.Tr>
                ))
              )}
            </Table.Tbody>
          </Table>
        </ScrollArea>
      </Paper>
    </Stack>
  );
}
