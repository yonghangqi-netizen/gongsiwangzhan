import { useEffect, useState } from "react";
import {
  ActionIcon,
  Alert,
  Button,
  Group,
  Modal,
  ScrollArea,
  Select,
  Stack,
  Switch,
  Table,
  Text,
  Textarea,
  TextInput
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import {
  IconAlertCircle,
  IconEdit,
  IconPlus,
  IconRefresh,
  IconTrash
} from "@tabler/icons-react";
import AdminPageHeader from "../components/AdminPageHeader.jsx";
import { getLabel, statusLabels, templateTypeLabels } from "../config.js";
import { apiRequest } from "../services/adminApi.js";
import SimplePagination from "../../components/SimplePagination.jsx";
import { clampPage, getPageCount, paginateItems } from "../../utils/pagination.js";

const emptyForm = {
  id: null,
  name: "",
  code: "",
  type: "page",
  description: "",
  supportsDetail: false,
  status: "published"
};

const PAGE_SIZE = 10;

export default function TemplateManagerPage() {
  const [templates, setTemplates] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [opened, setOpened] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  async function loadData() {
    setLoading(true);

    try {
      setTemplates(await apiRequest("/api/admin/templates"));
      setError("");
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function openCreate() {
    setForm(emptyForm);
    setOpened(true);
  }

  function openEdit(item) {
    setForm(item);
    setOpened(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const method = form.id ? "PUT" : "POST";
      const url = form.id ? `/api/admin/templates/${form.id}` : "/api/admin/templates";

      await apiRequest(url, {
        method,
        body: JSON.stringify(form)
      });

      setForm(emptyForm);
      setOpened(false);
      await loadData();
      notifications.show({
        color: "teal",
        title: "保存成功",
        message: form.id ? "模板已更新" : "模板已创建"
      });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("确认删除这个模板吗？")) {
      return;
    }

    try {
      await apiRequest(`/api/admin/templates/${id}`, { method: "DELETE" });
      await loadData();

      if (form.id === id) {
        setForm(emptyForm);
        setOpened(false);
      }

      notifications.show({
        color: "teal",
        title: "操作完成",
        message: "模板已删除"
      });
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  const headerMeta = (
    <>
      <span className="admin-page-meta-item">
        模板总数
        <strong>{templates.length}</strong>
      </span>
      <span className="admin-page-meta-separator">/</span>
      <span className="admin-page-meta-item">
        详情模板
        <strong>{templates.filter((item) => item.supportsDetail).length}</strong>
      </span>
      <span className="admin-page-meta-separator">/</span>
      <span className="admin-page-meta-item">
        已启用
        <strong>{templates.filter((item) => item.status === "published").length}</strong>
      </span>
    </>
  );
  const totalPages = getPageCount(templates.length, PAGE_SIZE);
  const currentPage = clampPage(page, totalPages);
  const pagedTemplates = paginateItems(templates, currentPage, PAGE_SIZE);

  useEffect(() => {
    setPage((current) => clampPage(current, totalPages));
  }, [totalPages]);

  return (
    <Stack gap="lg">
      <AdminPageHeader
        eyebrow="Template"
        title="模板管理"
        description="维护全景模板、案例模板和详情模板。"
        meta={headerMeta}
        actions={
          <Group gap="sm">
            <Button leftSection={<IconRefresh size={16} />} onClick={loadData} variant="default">
              刷新
            </Button>
            <Button leftSection={<IconPlus size={16} />} onClick={openCreate}>
              新建模板
            </Button>
          </Group>
        }
      />

      {error ? (
        <Alert color="red" icon={<IconAlertCircle size={16} />} radius="lg" variant="light">
          {error}
        </Alert>
      ) : null}

      <div className="admin-list-shell">
          <Table className="admin-table--compact" miw={900}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>模板名称</Table.Th>
                <Table.Th>Code</Table.Th>
                <Table.Th>模板类型</Table.Th>
                <Table.Th>详情页</Table.Th>
                <Table.Th>状态</Table.Th>
                <Table.Th>操作</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <Table.Tr key={index}>
                    <Table.Td colSpan={6}>
                      <Text c="dimmed" size="sm">
                        正在加载模板...
                      </Text>
                    </Table.Td>
                  </Table.Tr>
                ))
              ) : (
                pagedTemplates.map((item) => (
                  <Table.Tr key={item.id}>
                    <Table.Td>
                      <div className="admin-inline-cell">
                        <Text fw={600} size="sm">
                          {item.name}
                        </Text>
                        <Text c="dimmed" lineClamp={1} size="xs">
                          {item.description || "未填写描述"}
                        </Text>
                      </div>
                    </Table.Td>
                    <Table.Td>{item.code}</Table.Td>
                    <Table.Td>
                      <Text className="admin-meta-text" size="sm">
                        {getLabel(templateTypeLabels, item.type, item.type)}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Text c={item.supportsDetail ? "violet.7" : "gray.6"} fw={600} size="sm">
                        {item.supportsDetail ? "支持" : "否"}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Text c={item.status === "published" ? "teal.7" : "gray.6"} fw={600} size="sm">
                        {getLabel(statusLabels, item.status, item.status)}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Group gap={2}>
                        <ActionIcon color="blue" onClick={() => openEdit(item)} variant="subtle">
                          <IconEdit size={16} />
                        </ActionIcon>
                        <ActionIcon color="red" onClick={() => handleDelete(item.id)} variant="subtle">
                          <IconTrash size={16} />
                        </ActionIcon>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ))
              )}
            </Table.Tbody>
          </Table>
      </div>

      {!loading && templates.length > 0 ? (
        <SimplePagination
          currentPage={currentPage}
          onChange={setPage}
          totalPages={totalPages}
          variant="admin"
        />
      ) : null}

      <Modal
        className="admin-modal"
        onClose={() => setOpened(false)}
        opened={opened}
        size="lg"
        title={form.id ? "编辑模板" : "新建模板"}
      >
        <form onSubmit={handleSubmit}>
          <Stack className="admin-detail-shell admin-detail-shell--minimal" gap="lg">
            <div className="admin-detail-header">
              <div>
                <Text c="dimmed" size="xs">
                  模板详情
                </Text>
                <Text fw={700} size="lg">
                  {form.name || "未命名模板"}
                </Text>
              </div>
            </div>

            <div className="admin-detail-section">
              <Group grow>
                <TextInput label="模板名称" onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} value={form.name} />
                <TextInput label="Code" onChange={(event) => setForm((current) => ({ ...current, code: event.target.value }))} value={form.code} />
              </Group>

              <Select
                data={Object.entries(templateTypeLabels).map(([value, label]) => ({ value, label }))}
                label="模板类型"
                mt="md"
                onChange={(value) => setForm((current) => ({ ...current, type: value || "page" }))}
                value={form.type}
              />

              <Textarea
                label="描述"
                minRows={4}
                mt="md"
                onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
                value={form.description}
              />

              <Group grow mt="md">
                <Switch
                  checked={form.supportsDetail}
                  label="支持详情页"
                  onChange={(event) => {
                    const { checked } = event.currentTarget;
                    setForm((current) => ({ ...current, supportsDetail: checked }));
                  }}
                />
                <Select
                  data={[
                    { value: "published", label: "启用" },
                    { value: "draft", label: "草稿" }
                  ]}
                  label="状态"
                  onChange={(value) => setForm((current) => ({ ...current, status: value || "published" }))}
                  value={form.status}
                />
              </Group>
            </div>

            <Group justify="flex-end">
              <Button onClick={() => setOpened(false)} variant="default">
                取消
              </Button>
              <Button loading={saving} type="submit">
                {form.id ? "保存模板" : "创建模板"}
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </Stack>
  );
}
