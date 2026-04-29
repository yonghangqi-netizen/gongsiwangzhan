import { useEffect, useMemo, useState } from "react";
import {
  ActionIcon,
  Alert,
  Button,
  Drawer,
  Group,
  NumberInput,
  Select,
  SimpleGrid,
  Stack,
  Switch,
  Text,
  TextInput
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import {
  IconAlertCircle,
  IconArrowDown,
  IconArrowUp,
  IconChevronDown,
  IconChevronRight,
  IconCornerDownRight,
  IconEdit,
  IconPlus,
  IconRefresh,
  IconTrash
} from "@tabler/icons-react";
import AdminPageHeader from "../components/AdminPageHeader.jsx";
import { contentTypeLabels, getLabel } from "../config.js";
import { apiRequest } from "../services/adminApi.js";
import SimplePagination from "../../components/SimplePagination.jsx";
import { clampPage, getPageCount, paginateItems } from "../../utils/pagination.js";

const emptyForm = {
  id: null,
  label: "",
  slug: "",
  path: "",
  parentId: "",
  contentType: "page",
  templateCode: "",
  sortOrder: 0,
  isVisible: true
};

const PAGE_SIZE = 6;

function flattenTree(items, depth = 0) {
  return items.flatMap((item) => [
    { ...item, depth },
    ...(item.children?.length ? flattenTree(item.children, depth + 1) : [])
  ]);
}

function buildNavigationPayload(item, overrides = {}) {
  const next = { ...item, ...overrides };
  const parentId = next.parentId ? Number(next.parentId) : null;
  const contentType = next.contentType || "page";

  return {
    id: next.id,
    label: next.label,
    slug: next.slug,
    path: next.path,
    parentId,
    navKind: parentId ? "child" : contentType === "page" ? "page" : "section",
    contentType,
    templateCode: next.templateCode || "",
    icon: next.icon || "",
    sortOrder: Number(next.sortOrder || 0),
    isVisible: next.isVisible !== false
  };
}

export default function NavigationManagerPage() {
  const [navigationTree, setNavigationTree] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [drawerOpened, setDrawerOpened] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [expandedRoots, setExpandedRoots] = useState({});
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  const flatItems = useMemo(() => flattenTree(navigationTree), [navigationTree]);
  const rootItems = useMemo(() => navigationTree.filter((item) => !item.parentId), [navigationTree]);
  const activeItem = useMemo(
    () => (form.id ? flatItems.find((item) => item.id === form.id) || null : null),
    [flatItems, form.id]
  );
  const rootMap = useMemo(
    () => new Map(rootItems.map((item) => [String(item.id), item])),
    [rootItems]
  );
  const templateMap = useMemo(
    () => new Map(templates.map((item) => [item.code, item])),
    [templates]
  );
  const totalPages = useMemo(() => getPageCount(rootItems.length, PAGE_SIZE), [rootItems.length]);
  const currentPage = useMemo(() => clampPage(page, totalPages), [page, totalPages]);
  const visibleRootItems = useMemo(
    () => paginateItems(rootItems, currentPage, PAGE_SIZE),
    [currentPage, rootItems]
  );

  const effectiveContentType = useMemo(() => {
    if (!form.parentId) {
      return form.contentType || "page";
    }

    return rootMap.get(String(form.parentId))?.contentType || form.contentType || "page";
  }, [form.contentType, form.parentId, rootMap]);

  const parentOptions = useMemo(
    () =>
      [{ value: "", label: "作为主导航" }].concat(
        rootItems
          .filter((item) => item.id !== form.id)
          .map((item) => ({
            value: String(item.id),
            label: item.label
          }))
      ),
    [form.id, rootItems]
  );

  const templateOptions = useMemo(() => {
    const filtered = templates.filter((item) => {
      if (effectiveContentType === "page") {
        return item.type === "page";
      }

      if (effectiveContentType === "panorama") {
        return item.type === "panorama" || item.type === "page";
      }

      if (effectiveContentType === "case") {
        return item.type === "case" || item.type === "detail";
      }

      if (effectiveContentType === "news") {
        return item.type === "news" || item.type === "detail";
      }

      return true;
    });

    return [{ value: "", label: "不绑定模板" }].concat(
      filtered.map((item) => ({
        value: item.code,
        label: item.name
      }))
    );
  }, [effectiveContentType, templates]);

  const lockParentSelection = Boolean(activeItem && !activeItem.parentId && activeItem.children?.length);

  async function loadData() {
    setLoading(true);

    try {
      const data = await apiRequest("/api/admin/bootstrap");
      setNavigationTree(data.navigationTree || []);
      setTemplates(data.templates || []);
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

  useEffect(() => {
    if (!rootItems.length) {
      return;
    }

    setExpandedRoots((current) => {
      const next = { ...current };

      rootItems.forEach((item) => {
        if (!(item.id in next)) {
          next[item.id] = true;
        }
      });

      return next;
    });
  }, [rootItems]);

  useEffect(() => {
    setPage((current) => clampPage(current, totalPages));
  }, [totalPages]);

  function getNextSortOrder(parentId = "") {
    const siblings = parentId
      ? rootMap.get(String(parentId))?.children || []
      : rootItems;
    const maxSortOrder = siblings.reduce((maxValue, item) => Math.max(maxValue, Number(item.sortOrder || 0)), 0);

    return maxSortOrder + 10;
  }

  function startEdit(item) {
    setForm({
      id: item.id,
      label: item.label,
      slug: item.slug,
      path: item.path,
      parentId: item.parentId ? String(item.parentId) : "",
      contentType: item.contentType,
      templateCode: item.templateCode || "",
      sortOrder: item.sortOrder,
      isVisible: item.isVisible
    });
    setDrawerOpened(true);
  }

  function startCreate(parentItem = null) {
    setForm({
      ...emptyForm,
      parentId: parentItem ? String(parentItem.id) : "",
      contentType: parentItem?.contentType || "page",
      sortOrder: getNextSortOrder(parentItem?.id ? String(parentItem.id) : "")
    });
    setDrawerOpened(true);
  }

  function handleParentChange(value) {
    const parent = value ? rootMap.get(String(value)) : null;

    setForm((current) => ({
      ...current,
      parentId: value || "",
      contentType: parent?.contentType || current.contentType,
      templateCode: parent ? "" : current.templateCode
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (lockParentSelection && form.parentId) {
        throw new Error("含有子导航的主导航不能直接改成子导航，请先清理其子节点。");
      }

      const payload = buildNavigationPayload({
        ...form,
        contentType: effectiveContentType
      });
      const method = form.id ? "PUT" : "POST";
      const url = form.id ? `/api/admin/navigations/${form.id}` : "/api/admin/navigations";
      const tree = await apiRequest(url, {
        method,
        body: JSON.stringify(payload)
      });

      setNavigationTree(tree);
      setForm(emptyForm);
      setDrawerOpened(false);
      notifications.show({
        color: "teal",
        title: "保存成功",
        message: form.id ? "导航已更新" : "导航已创建"
      });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item) {
    const nodeLabel = item.children?.length
      ? `确认删除「${item.label}」及其 ${item.children.length} 个子导航吗？`
      : `确认删除「${item.label}」吗？`;

    if (!window.confirm(nodeLabel)) {
      return;
    }

    try {
      await apiRequest(`/api/admin/navigations/${item.id}`, { method: "DELETE" });
      await loadData();

      if (form.id === item.id) {
        setForm(emptyForm);
        setDrawerOpened(false);
      }

      notifications.show({
        color: "teal",
        title: "操作完成",
        message: "导航节点已删除"
      });
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  async function handleMove(item, direction) {
    const siblings = (item.parentId
      ? rootMap.get(String(item.parentId))?.children || []
      : rootItems
    )
      .slice()
      .sort((left, right) => Number(left.sortOrder || 0) - Number(right.sortOrder || 0));
    const index = siblings.findIndex((entry) => entry.id === item.id);
    const swapTarget = siblings[index + direction];

    if (!swapTarget) {
      return;
    }

    try {
      await apiRequest(`/api/admin/navigations/${item.id}`, {
        method: "PUT",
        body: JSON.stringify(buildNavigationPayload(item, { sortOrder: swapTarget.sortOrder }))
      });
      await apiRequest(`/api/admin/navigations/${swapTarget.id}`, {
        method: "PUT",
        body: JSON.stringify(buildNavigationPayload(swapTarget, { sortOrder: item.sortOrder }))
      });
      await loadData();
    } catch (moveError) {
      setError(moveError.message);
    }
  }

  function getTemplateLabel(code) {
    if (!code) {
      return "未绑定模板";
    }

    return templateMap.get(code)?.name || code;
  }

  function toggleRoot(rootId) {
    setExpandedRoots((current) => ({
      ...current,
      [rootId]: current[rootId] === false ? true : !current[rootId]
    }));
  }

  function renderRow(item, siblings, isChild = false, childCount = 0) {
    const sortedSiblings = siblings
      .slice()
      .sort((left, right) => Number(left.sortOrder || 0) - Number(right.sortOrder || 0));
    const index = sortedSiblings.findIndex((entry) => entry.id === item.id);
    const canMoveUp = index > 0;
    const canMoveDown = index < sortedSiblings.length - 1;
    const isExpanded = expandedRoots[item.id] !== false;

    return (
      <div className={`admin-nav-row ${isChild ? "is-child" : "is-root"}`} key={item.id}>
        <div className="admin-nav-leading">
          {!isChild ? (
            <ActionIcon
              aria-label={isExpanded ? "收起子导航" : "展开子导航"}
              className="admin-nav-toggle"
              disabled={!childCount}
              onClick={() => toggleRoot(item.id)}
              variant="subtle"
            >
              {childCount ? (
                isExpanded ? <IconChevronDown size={15} /> : <IconChevronRight size={15} />
              ) : (
                <span className="admin-nav-toggle-dot" />
              )}
            </ActionIcon>
          ) : null}
          <span className="admin-nav-order">{String(item.sortOrder || 0).padStart(2, "0")}</span>
          {isChild ? (
            <span className="admin-nav-branch">
              <IconCornerDownRight size={14} />
            </span>
          ) : null}
        </div>

        <div className="admin-nav-main">
          <div className="admin-nav-inline">
            <span className="admin-nav-name">{item.label}</span>
            {!isChild && childCount ? (
              <span className="admin-nav-count">{childCount} 个子导航</span>
            ) : null}
            <span className="admin-nav-path">{item.path || "/"}</span>
            <span className="admin-nav-meta-inline">
              {isChild ? "子导航" : "主导航"} / {getLabel(contentTypeLabels, item.contentType, item.contentType)} /{" "}
              {getTemplateLabel(item.templateCode)}
              {!item.isVisible ? " / 已隐藏" : ""}
            </span>
          </div>
        </div>

        <Group className="admin-nav-actions" gap={4} wrap="nowrap">
          <ActionIcon
            aria-label="上移"
            disabled={!canMoveUp}
            onClick={() => handleMove(item, -1)}
            variant="subtle"
          >
            <IconArrowUp size={16} />
          </ActionIcon>
          <ActionIcon
            aria-label="下移"
            disabled={!canMoveDown}
            onClick={() => handleMove(item, 1)}
            variant="subtle"
          >
            <IconArrowDown size={16} />
          </ActionIcon>
          {!isChild ? (
            <ActionIcon aria-label="新增子导航" color="blue" onClick={() => startCreate(item)} variant="subtle">
              <IconPlus size={16} />
            </ActionIcon>
          ) : null}
          <ActionIcon aria-label="编辑导航" color="blue" onClick={() => startEdit(item)} variant="subtle">
            <IconEdit size={16} />
          </ActionIcon>
          <ActionIcon aria-label="删除导航" color="red" onClick={() => handleDelete(item)} variant="subtle">
            <IconTrash size={16} />
          </ActionIcon>
        </Group>
      </div>
    );
  }

  const headerMeta = (
    <>
      <span className="admin-page-meta-item">
        主导航
        <strong>{rootItems.length}</strong>
      </span>
      <span className="admin-page-meta-separator">/</span>
      <span className="admin-page-meta-item">
        子导航
        <strong>{flatItems.filter((item) => item.parentId).length}</strong>
      </span>
      <span className="admin-page-meta-separator">/</span>
      <span className="admin-page-meta-item">
        模板映射
        <strong>{flatItems.filter((item) => item.templateCode).length}</strong>
      </span>
    </>
  );

  return (
    <Stack gap="lg">
      <AdminPageHeader
        eyebrow="Navigation"
        title="导航管理"
        description="用树状列表维护主导航与子导航，支持就地排序和模板绑定。"
        meta={headerMeta}
        actions={
          <Group gap="sm">
            <Button leftSection={<IconRefresh size={16} />} onClick={loadData} variant="default">
              刷新
            </Button>
            <Button leftSection={<IconPlus size={16} />} onClick={() => startCreate()}>
              新建主导航
            </Button>
          </Group>
        }
      />

      {error ? (
        <Alert color="red" icon={<IconAlertCircle size={16} />} radius="lg" variant="light">
          {error}
        </Alert>
      ) : null}

      <div className="admin-nav-tree-shell">
        {loading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <div className="admin-nav-tree-card is-loading" key={index}>
              <Text c="dimmed" size="sm">
                正在加载导航结构...
              </Text>
            </div>
          ))
        ) : rootItems.length === 0 ? (
          <div className="admin-nav-tree-card is-loading">
            <Stack align="center" gap={10}>
              <Text c="dimmed" size="sm">
                当前还没有主导航，先创建一个主导航开始管理。
              </Text>
              <Button onClick={() => startCreate()} size="xs">
                新建主导航
              </Button>
            </Stack>
          </div>
        ) : (
          visibleRootItems.map((item) => {
            const children = (item.children || [])
              .slice()
              .sort((left, right) => Number(left.sortOrder || 0) - Number(right.sortOrder || 0));
            const isExpanded = expandedRoots[item.id] !== false;

            return (
              <section className="admin-nav-group" key={item.id}>
                {renderRow(item, rootItems, false, children.length)}

                {children.length ? (
                  <div className={`admin-nav-children ${isExpanded ? "is-open" : "is-collapsed"}`}>
                    {isExpanded ? children.map((child) => renderRow(child, children, true)) : null}
                  </div>
                ) : null}
              </section>
            );
          })
        )}
      </div>

      {!loading && rootItems.length > 0 ? (
        <SimplePagination
          currentPage={currentPage}
          onChange={setPage}
          totalPages={totalPages}
          variant="admin"
        />
      ) : null}

      <Drawer
        className="admin-drawer"
        onClose={() => setDrawerOpened(false)}
        opened={drawerOpened}
        padding="lg"
        size="lg"
        title={form.id ? "编辑导航" : "新建导航"}
      >
        <form onSubmit={handleSubmit}>
          <Stack className="admin-detail-shell admin-detail-shell--minimal" gap="lg">
            <div className="admin-detail-header">
              <div>
                <Text c="dimmed" size="xs">
                  导航详情
                </Text>
                <Text fw={700} size="lg">
                  {form.label || "未命名导航"}
                </Text>
              </div>
              {form.id ? (
                <Text c="dimmed" size="sm">
                  ID：{form.id}
                </Text>
              ) : null}
            </div>

            <div className="admin-detail-section">
              <Text className="admin-section-title">基础设置</Text>
              <Text className="admin-form-section-note" mt={6}>
                主导航仅支持一层子导航。选择上级导航后，会自动按主导航类型绑定内容模型。
              </Text>

              <SimpleGrid cols={{ base: 1, sm: 2 }} mt="md" spacing="md">
                <TextInput
                  label="导航名称"
                  onChange={(event) => setForm((current) => ({ ...current, label: event.target.value }))}
                  value={form.label}
                />
                <TextInput
                  label="Slug"
                  onChange={(event) => setForm((current) => ({ ...current, slug: event.target.value }))}
                  value={form.slug}
                />
              </SimpleGrid>

              <TextInput
                label="路径"
                mt="md"
                onChange={(event) => setForm((current) => ({ ...current, path: event.target.value }))}
                value={form.path}
              />

              <SimpleGrid cols={{ base: 1, sm: 2 }} mt="md" spacing="md">
                <Select
                  comboboxProps={{ withinPortal: false }}
                  data={parentOptions}
                  disabled={lockParentSelection}
                  label="上级导航"
                  onChange={handleParentChange}
                  value={form.parentId ? String(form.parentId) : ""}
                />
                <Select
                  comboboxProps={{ withinPortal: false }}
                  data={[
                    { value: "page", label: "页面" },
                    { value: "panorama", label: "全景" },
                    { value: "case", label: "案例" },
                    { value: "news", label: "资讯" }
                  ]}
                  disabled={Boolean(form.parentId)}
                  label="内容模型"
                  onChange={(value) =>
                    setForm((current) => ({
                      ...current,
                      contentType: value || "page",
                      templateCode: ""
                    }))
                  }
                  value={effectiveContentType}
                />
              </SimpleGrid>

              <SimpleGrid cols={{ base: 1, sm: 2 }} mt="md" spacing="md">
                <Select
                  comboboxProps={{ withinPortal: false }}
                  data={templateOptions}
                  label="模板页"
                  onChange={(value) => setForm((current) => ({ ...current, templateCode: value || "" }))}
                  value={form.templateCode || ""}
                />
                <NumberInput
                  label="排序"
                  min={0}
                  onChange={(value) => setForm((current) => ({ ...current, sortOrder: Number(value) || 0 }))}
                  value={form.sortOrder}
                />
              </SimpleGrid>

              <Switch
                checked={form.isVisible}
                label="在前台显示"
                mt="md"
                onChange={(event) => {
                  const { checked } = event.currentTarget;
                  setForm((current) => ({ ...current, isVisible: checked }));
                }}
              />
            </div>

            <Group justify="flex-end">
              <Button onClick={() => setDrawerOpened(false)} variant="default">
                取消
              </Button>
              <Button loading={saving} type="submit">
                {form.id ? "保存修改" : "创建导航"}
              </Button>
            </Group>
          </Stack>
        </form>
      </Drawer>
    </Stack>
  );
}
