import { useEffect, useMemo, useState } from "react";
import {
  ActionIcon,
  Alert,
  AspectRatio,
  Badge,
  Button,
  Divider,
  Drawer,
  FileButton,
  Group,
  Image,
  NumberInput,
  ScrollArea,
  Select,
  SimpleGrid,
  Stack,
  Switch,
  Table,
  TagsInput,
  Text,
  TextInput,
  Textarea
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import {
  IconAlertCircle,
  IconEdit,
  IconEye,
  IconPhotoUp,
  IconPlus,
  IconRefresh,
  IconTrash
} from "@tabler/icons-react";
import AdminPageHeader from "../components/AdminPageHeader.jsx";
import RichTextEditor from "../components/RichTextEditor.jsx";
import {
  contentTypeLabels,
  formatDateTime,
  getLabel,
  homeSectionLabels,
  statusLabels
} from "../config.js";
import { apiRequest, uploadMedia } from "../services/adminApi.js";
import { getPublicContentHref } from "../../services/publicApi.js";
import SimplePagination from "../../components/SimplePagination.jsx";
import { clampPage, getPageCount, paginateItems } from "../../utils/pagination.js";

const PAGE_SIZE = 10;

const accentByType = {
  panorama: "blue",
  case: "violet",
  news: "cyan"
};

const homeSectionByType = {
  panorama: "vr",
  case: "twin",
  news: "news"
};

const accentByNavigationSlug = {
  "vr-panorama": "blue",
  scenic: "cyan",
  realestate: "blue",
  exhibition: "violet",
  campus: "emerald",
  enterprise: "blue",
  other: "cyan",
  "exhibition-museum": "violet",
  "primary-education": "emerald",
  hotel: "amber",
  "higher-education": "blue",
  "digital-twin": "violet",
  "digital-twin-case": "violet",
  "virtual-simulation": "blue",
  "ar-mr-interaction": "cyan",
  "immersive-display": "amber",
  factory: "violet",
  city: "cyan",
  park: "emerald",
  building: "amber",
  news: "cyan"
};

const homeSectionByNavigationSlug = {
  "vr-panorama": "vr",
  "digital-twin": "twin",
  news: "news"
};

const emptyForm = {
  id: null,
  type: "case",
  navigationId: "",
  templateCode: "article-detail",
  title: "",
  subtitle: "",
  summary: "",
  bodyHtml: "",
  coverUrl: "",
  thumbnailUrl: "",
  externalUrl: "",
  tags: [],
  status: "published",
  accent: "violet",
  isPinned: false,
  isRecommended: false,
  homeSection: "",
  sortOrder: 0
};

function getRecommendedTemplateCode(type) {
  return type === "panorama" ? "panorama-list" : "article-detail";
}

function extractFirstImageUrl(html = "") {
  const match = String(html).match(/<img[^>]+src=["']([^"']+)["'][^>]*>/i);
  return match?.[1]?.trim() || "";
}

function normalizeImageFields(url = "") {
  const normalized = String(url || "").trim();

  return {
    coverUrl: normalized,
    thumbnailUrl: normalized
  };
}

function getRecommendedAccent(type, navigationId, navigationFlat) {
  if (!navigationId) {
    return accentByType[type] || "blue";
  }

  const byId = new Map(navigationFlat.map((item) => [String(item.id), item]));
  const selected = byId.get(String(navigationId));

  if (!selected) {
    return accentByType[type] || "blue";
  }

  let current = selected;

  while (current?.parentId && byId.has(String(current.parentId))) {
    current = byId.get(String(current.parentId));
  }

  return (
    accentByNavigationSlug[selected.slug] ||
    accentByNavigationSlug[current?.slug] ||
    accentByType[selected.contentType] ||
    accentByType[type] ||
    "blue"
  );
}

function getRecommendedHomeSection(type, navigationId, navigationFlat) {
  if (!navigationId) {
    return homeSectionByType[type] || "";
  }

  const byId = new Map(navigationFlat.map((item) => [String(item.id), item]));
  const selected = byId.get(String(navigationId));

  if (!selected) {
    return homeSectionByType[type] || "";
  }

  let current = selected;

  while (current?.parentId && byId.has(String(current.parentId))) {
    current = byId.get(String(current.parentId));
  }

  return (
    homeSectionByNavigationSlug[selected.slug] ||
    homeSectionByNavigationSlug[current?.slug] ||
    homeSectionByType[selected.contentType] ||
    homeSectionByType[type] ||
    ""
  );
}

function contentToForm(item, navigationFlat = []) {
  if (!item) {
    return {
      ...emptyForm,
      accent: getRecommendedAccent(emptyForm.type, emptyForm.navigationId, navigationFlat)
    };
  }

  const imageUrl = item.coverUrl || item.thumbnailUrl || extractFirstImageUrl(item.bodyHtml);

  return {
    id: item.id,
    type: item.type,
    navigationId: String(item.navigationId || ""),
    templateCode: item.templateCode || getRecommendedTemplateCode(item.type || emptyForm.type),
    title: item.title || "",
    subtitle: item.subtitle || "",
    summary: item.summary || "",
    bodyHtml: item.bodyHtml || "",
    coverUrl: imageUrl || "",
    thumbnailUrl: imageUrl || "",
    externalUrl: item.externalUrl || "",
    tags: Array.isArray(item.tags) ? item.tags : [],
    status: item.status || "draft",
    accent:
      item.accent || getRecommendedAccent(item.type, String(item.navigationId || ""), navigationFlat),
    isPinned: Boolean(item.isPinned),
    isRecommended: Boolean(item.isRecommended),
    homeSection: item.isRecommended
      ? item.homeSection ||
        getRecommendedHomeSection(item.type, String(item.navigationId || ""), navigationFlat)
      : "",
    sortOrder: item.sortOrder || 0
  };
}

function getContentPreviewImage(item) {
  return item?.thumbnailUrl || item?.coverUrl || extractFirstImageUrl(item?.bodyHtml);
}

function getContentSortTimestamp(item) {
  return (
    new Date(item?.updatedAt || item?.publishedAt || item?.createdAt || 0).getTime() ||
    Number(item?.id) ||
    0
  );
}

function PinGlyph(props) {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" {...props}>
      <path
        d="M14.25 3.5a1 1 0 0 0-1-1h-2.5a1 1 0 0 0-1 1v3.19l-4.18 4.4a1 1 0 0 0 .72 1.69H10.5V20a1.5 1.5 0 0 0 3 0v-7.12h4.22a1 1 0 0 0 .72-1.69l-4.19-4.4V3.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function RecommendGlyph(props) {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" {...props}>
      <path
        d="M12 2.75 14.7 8.2l6 .87-4.34 4.22 1.02 5.96L12 16.33l-5.38 2.92 1.03-5.96L3.3 9.07l6-.87L12 2.75Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ContentManagerPage() {
  const [contents, setContents] = useState([]);
  const [navigationFlat, setNavigationFlat] = useState([]);
  const [meta, setMeta] = useState(null);
  const [filterType, setFilterType] = useState("");
  const [keyword, setKeyword] = useState("");
  const [activeId, setActiveId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [drawerOpened, setDrawerOpened] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  async function loadData(nextType = filterType) {
    setLoading(true);

    try {
      const [bootstrap, metaData, contentList] = await Promise.all([
        apiRequest("/api/admin/bootstrap"),
        apiRequest("/api/admin/meta"),
        apiRequest(`/api/admin/contents${nextType ? `?type=${nextType}` : ""}`)
      ]);

      setNavigationFlat(bootstrap.navigationFlat || []);
      setMeta(metaData);
      setContents(contentList);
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

  const filterOptions = useMemo(
    () =>
      [{ value: "", label: "全部" }].concat(
        (meta?.contentTypes || []).map((item) => ({
          value: item,
          label: getLabel(contentTypeLabels, item, item)
        }))
      ),
    [meta]
  );

  const navigationOptions = useMemo(
    () => {
      const byId = new Map(navigationFlat.map((item) => [String(item.id), item]));

      return navigationFlat
        .filter((item) => item.contentType === form.type)
        .map((item) => {
          const parent = item.parentId ? byId.get(String(item.parentId)) : null;

          return {
            value: String(item.id),
            label: parent ? `${parent.label} / ${item.label}` : item.label
          };
        });
    },
    [form.type, navigationFlat]
  );

  const visibleContents = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();
    const source = normalizedKeyword
      ? contents.filter((item) => {
          const bucket = [
            item.title,
            item.subtitle,
            item.summary,
            item.navigationLabel,
            ...(item.tags || [])
          ]
            .join(" ")
            .toLowerCase();

          return bucket.includes(normalizedKeyword);
        })
      : contents;

    return [...source].sort((left, right) => {
      const timeDiff = getContentSortTimestamp(right) - getContentSortTimestamp(left);
      if (timeDiff !== 0) {
        return timeDiff;
      }

      return Number(right.id || 0) - Number(left.id || 0);
    });
  }, [contents, keyword]);
  const totalPages = useMemo(() => getPageCount(visibleContents.length, PAGE_SIZE), [visibleContents.length]);
  const currentPage = useMemo(() => clampPage(page, totalPages), [page, totalPages]);
  const pagedContents = useMemo(
    () => paginateItems(visibleContents, currentPage, PAGE_SIZE),
    [currentPage, visibleContents]
  );

  const recommendedAccent = useMemo(
    () => getRecommendedAccent(form.type, form.navigationId, navigationFlat),
    [form.navigationId, form.type, navigationFlat]
  );
  const recommendedHomeSection = useMemo(
    () => getRecommendedHomeSection(form.type, form.navigationId, navigationFlat),
    [form.navigationId, form.type, navigationFlat]
  );
  const recommendedTemplateCode = useMemo(
    () => getRecommendedTemplateCode(form.type),
    [form.type]
  );

  const effectiveCoverUrl = useMemo(
    () => form.coverUrl || form.thumbnailUrl || extractFirstImageUrl(form.bodyHtml),
    [form.bodyHtml, form.coverUrl, form.thumbnailUrl]
  );

  useEffect(() => {
    setPage(1);
  }, [filterType, keyword]);

  useEffect(() => {
    setPage((current) => clampPage(current, totalPages));
  }, [totalPages]);

  useEffect(() => {
    if (!form.navigationId) {
      return;
    }

    if (navigationOptions.some((item) => item.value === String(form.navigationId))) {
      return;
    }

    setForm((current) => ({
      ...current,
      navigationId: "",
      accent: getRecommendedAccent(current.type, "", navigationFlat),
      homeSection: current.isRecommended ? getRecommendedHomeSection(current.type, "", navigationFlat) : "",
      templateCode: getRecommendedTemplateCode(current.type)
    }));
  }, [form.navigationId, navigationOptions]);

  function startCreate() {
    setActiveId(null);
    setForm({
      ...emptyForm,
      templateCode: getRecommendedTemplateCode(emptyForm.type),
      accent: getRecommendedAccent(emptyForm.type, emptyForm.navigationId, navigationFlat)
    });
    setDrawerOpened(true);
  }

  async function editContent(id) {
    try {
      const detail = await apiRequest(`/api/admin/contents/${id}`);
      setActiveId(id);
      setForm(contentToForm(detail, navigationFlat));
      setDrawerOpened(true);
    } catch (loadError) {
      setError(loadError.message);
    }
  }

  function handleTypeChange(nextType) {
    setForm((current) => {
      const incomingType = nextType || "case";
      const nextRecommended = getRecommendedAccent(
        incomingType,
        current.navigationId,
        navigationFlat
      );

      return {
        ...current,
        type: incomingType,
        templateCode: getRecommendedTemplateCode(incomingType),
        accent: nextRecommended,
        homeSection: current.isRecommended
          ? getRecommendedHomeSection(incomingType, current.navigationId, navigationFlat)
          : ""
      };
    });
  }

  function handleNavigationChange(nextNavigationId) {
    setForm((current) => {
      const nextRecommended = getRecommendedAccent(
        current.type,
        nextNavigationId || "",
        navigationFlat
      );

      return {
        ...current,
        navigationId: nextNavigationId || "",
        accent: nextRecommended,
        homeSection: current.isRecommended
          ? getRecommendedHomeSection(current.type, nextNavigationId || "", navigationFlat)
          : ""
      };
    });
  }

  function setCoverImage(nextUrl) {
    setForm((current) => ({
      ...current,
      ...normalizeImageFields(nextUrl)
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const payload = {
        ...form,
        navigationId: Number(form.navigationId),
        tags: (form.tags || []).map((item) => item.trim()).filter(Boolean),
        templateCode: recommendedTemplateCode,
        accent: recommendedAccent,
        homeSection: form.isRecommended ? recommendedHomeSection : "",
        ...normalizeImageFields(effectiveCoverUrl)
      };

      const method = form.id ? "PUT" : "POST";
      const url = form.id ? `/api/admin/contents/${form.id}` : "/api/admin/contents";
      const saved = await apiRequest(url, {
        method,
        body: JSON.stringify(payload)
      });

      await loadData(filterType);
      setActiveId(saved.id);
      setForm(contentToForm(saved, navigationFlat));
      setDrawerOpened(false);
      notifications.show({
        color: "teal",
        title: "保存成功",
        message: form.id ? "内容已更新" : "内容已创建"
      });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id = form.id, title = form.title || "") {
    if (!id) {
      return;
    }

    const confirmed = window.confirm(
      title ? `确认删除「${title}」吗？此操作不可恢复。` : "确认删除当前内容吗？"
    );

    if (!confirmed) {
      return;
    }

    try {
      await apiRequest(`/api/admin/contents/${id}`, { method: "DELETE" });

      if (form.id === id) {
        setForm(contentToForm(null, navigationFlat));
        setActiveId(null);
        setDrawerOpened(false);
      }

      await loadData(filterType);
      notifications.show({
        color: "teal",
        title: "操作完成",
        message: "内容已删除"
      });
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  async function handleImageUpload(file) {
    try {
      const media = await uploadMedia(file, `cover-${file.name}`);
      setCoverImage(media.url);
      notifications.show({
        color: "teal",
        title: "上传成功",
        message: "封面图已更新"
      });
    } catch (uploadError) {
      setError(uploadError.message);
    }
  }

  return (
    <Stack gap="lg">
      <AdminPageHeader
        eyebrow="Content"
        title="内容管理"
        description="统一维护全景、案例、新闻内容，并支持置顶、推荐、封面和富文本详情。"
        actions={
          <Group gap="sm">
            <Button leftSection={<IconRefresh size={16} />} onClick={() => loadData()} variant="default">
              刷新
            </Button>
            <Button leftSection={<IconPlus size={16} />} onClick={startCreate}>
              新建内容
            </Button>
          </Group>
        }
      />

      {error ? (
        <Alert color="red" icon={<IconAlertCircle size={16} />} radius="lg" variant="light">
          {error}
        </Alert>
      ) : null}

      <div className="admin-toolbar admin-toolbar--single admin-toolbar--filters">
        <div className="admin-toolbar-group">
          <div className="admin-filter-tabs" role="tablist">
            {filterOptions.map((item) => (
              <button
                className={`admin-filter-tab ${filterType === item.value ? "is-active" : ""}`}
                key={item.value || "all"}
                onClick={async () => {
                  setFilterType(item.value);
                  await loadData(item.value);
                }}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>

          <TextInput
            className="admin-toolbar-search"
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="搜索标题、摘要、标签或所属导航"
            value={keyword}
          />
        </div>

        <Text className="admin-toolbar-count" size="sm">
          共 {visibleContents.length} 条
        </Text>
      </div>

      <div className="admin-list-shell">
          <Table className="admin-table--compact" miw={980}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>内容</Table.Th>
                <Table.Th>类型</Table.Th>
                <Table.Th>所属导航</Table.Th>
                <Table.Th>状态</Table.Th>
                <Table.Th>更新时间</Table.Th>
                <Table.Th>操作</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {loading ? (
                Array.from({ length: 6 }).map((_, index) => (
                  <Table.Tr key={index}>
                    <Table.Td colSpan={6}>
                      <Text c="dimmed" size="sm">
                        正在加载内容...
                      </Text>
                    </Table.Td>
                  </Table.Tr>
                ))
              ) : (
                pagedContents.map((item) => {
                  return (
                    <Table.Tr key={item.id}>
                      <Table.Td>
                        <div className="admin-title-inline">
                          <Text className="admin-title-text" size="sm">
                            {item.title}
                          </Text>
                          {item.isPinned ? (
                            <span className="admin-title-flag is-pinned" title="置顶">
                              <PinGlyph className="admin-title-flag-icon" />
                            </span>
                          ) : null}
                          {item.isRecommended ? (
                            <span className="admin-title-flag is-recommended" title="推荐">
                              <RecommendGlyph className="admin-title-flag-icon" />
                            </span>
                          ) : null}
                        </div>
                      </Table.Td>

                      <Table.Td>
                        <Text className="admin-meta-text" size="sm">
                          {getLabel(contentTypeLabels, item.type, item.type)}
                        </Text>
                      </Table.Td>

                      <Table.Td>{item.navigationLabel || "-"}</Table.Td>

                      <Table.Td>
                        <Text c={item.status === "published" ? "teal.7" : "gray.6"} fw={600} size="sm">
                          {getLabel(statusLabels, item.status, item.status)}
                        </Text>
                      </Table.Td>

                      <Table.Td>{formatDateTime(item.updatedAt)}</Table.Td>

                      <Table.Td>
                        <Group className="admin-content-actions" gap={2} wrap="nowrap">
                          <ActionIcon
                            aria-label="编辑内容"
                            color="blue"
                            onClick={() => editContent(item.id)}
                            variant="subtle"
                          >
                            <IconEdit size={16} />
                          </ActionIcon>
                          <ActionIcon
                            aria-label="预览内容"
                            component="a"
                            color="gray"
                            href={getPublicContentHref(item, navigationFlat)}
                            rel="noreferrer"
                            target="_blank"
                            variant="subtle"
                          >
                            <IconEye size={16} />
                          </ActionIcon>
                          <ActionIcon
                            aria-label="删除内容"
                            color="red"
                            onClick={() => handleDelete(item.id, item.title)}
                            variant="subtle"
                          >
                            <IconTrash size={16} />
                          </ActionIcon>
                        </Group>
                      </Table.Td>
                    </Table.Tr>
                  );
                })
              )}
            </Table.Tbody>
          </Table>
      </div>

      {!loading && visibleContents.length > 0 ? (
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
        size="72%"
        title={form.id ? `编辑内容 #${form.id}` : "新建内容"}
      >
        <form onSubmit={handleSubmit}>
          <Stack className="admin-detail-shell admin-detail-shell--minimal" gap="lg">
            <div className="admin-detail-header">
              <div>
                <Text c="dimmed" size="xs">
                  内容详情
                </Text>
                <Text fw={700} size="lg">
                  {form.title || "未命名内容"}
                </Text>
              </div>

              <Group gap="lg">
                <Text className="admin-meta-text" size="sm">
                  类型：{getLabel(contentTypeLabels, form.type, form.type)}
                </Text>
                <Text c="dimmed" size="sm">
                  状态：{getLabel(statusLabels, form.status, form.status)}
                </Text>
                {form.id ? (
                  <Text c="dimmed" size="sm">
                    ID：{form.id}
                  </Text>
                ) : null}
              </Group>
            </div>

            <Divider />

            <div className="admin-detail-section">
              <Text className="admin-section-title">基础信息</Text>

              <SimpleGrid cols={{ base: 1, sm: 2 }} mt="md" spacing="md">
                <Select
                  comboboxProps={{ withinPortal: false }}
                  data={(meta?.contentTypes || []).map((item) => ({
                    value: item,
                    label: getLabel(contentTypeLabels, item, item)
                  }))}
                  label="内容类型"
                  onChange={handleTypeChange}
                  value={form.type}
                />
                <Select
                  comboboxProps={{ withinPortal: false }}
                  data={navigationOptions}
                  label="所属导航"
                  nothingFoundMessage="当前类型暂无可用导航"
                  onChange={handleNavigationChange}
                  placeholder="请选择所属导航"
                  searchable
                  value={form.navigationId ? String(form.navigationId) : ""}
                />
              </SimpleGrid>

              <SimpleGrid cols={{ base: 1, sm: 2 }} mt="md" spacing="md">
                <Select
                  comboboxProps={{ withinPortal: false }}
                  data={(meta?.contentStatus || []).map((item) => ({
                    value: item,
                    label: getLabel(statusLabels, item, item)
                  }))}
                  label="状态"
                  onChange={(value) => setForm((current) => ({ ...current, status: value || "published" }))}
                  value={form.status}
                />
                <Text className="admin-form-section-note">
                  模板会根据内容类型自动匹配：
                  {recommendedTemplateCode === "panorama-list" ? " 当前使用全景列表模板。" : " 当前使用通用详情模板。"}
                </Text>
              </SimpleGrid>

              <Stack gap="md" mt="md">
                <TextInput
                  label="标题"
                  onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                  value={form.title}
                />
                <TextInput
                  label="副标题"
                  onChange={(event) => setForm((current) => ({ ...current, subtitle: event.target.value }))}
                  value={form.subtitle}
                />
                <Textarea
                  label="摘要"
                  minRows={4}
                  onChange={(event) => setForm((current) => ({ ...current, summary: event.target.value }))}
                  value={form.summary}
                />
              </Stack>
            </div>

            <Divider />

            <div className="admin-detail-section">
              <Text className="admin-section-title">图片与分发</Text>

              <div className="admin-media-layout">
                <Stack className="admin-media-fields" gap="md">
                  <TextInput
                    label="封面图地址"
                    onChange={(event) => setCoverImage(event.target.value)}
                    value={form.coverUrl}
                  />

                  <Group gap="sm">
                    <FileButton accept="image/*" onChange={(file) => file && handleImageUpload(file)}>
                      {(props) => (
                        <Button {...props} leftSection={<IconPhotoUp size={16} />} variant="default">
                          上传封面图
                        </Button>
                      )}
                    </FileButton>

                    {effectiveCoverUrl ? (
                      <Button onClick={() => setCoverImage("")} variant="subtle">
                        清空封面
                      </Button>
                    ) : null}
                  </Group>

                  <Text className="admin-form-section-note">
                    列表缩略图与详情封面共用同一张图。若未单独上传，将自动读取正文中的第一张图片作为封面。
                  </Text>

                  <TextInput
                    label="外链地址（全景内容可用）"
                    onChange={(event) => setForm((current) => ({ ...current, externalUrl: event.target.value }))}
                    value={form.externalUrl}
                  />

                  <TagsInput
                    comboboxProps={{ withinPortal: false }}
                    label="标签"
                    onChange={(value) => setForm((current) => ({ ...current, tags: value }))}
                    placeholder="输入标签后回车"
                    value={form.tags}
                  />
                </Stack>

                <Stack className="admin-media-preview-panel" gap="sm">
                  <Text className="admin-section-subtitle">封面预览</Text>
                  <AspectRatio className="admin-content-preview admin-content-preview--compact" ratio={4 / 3}>
                    {effectiveCoverUrl ? (
                      <Image alt={form.title || "封面图"} src={effectiveCoverUrl} />
                    ) : (
                      <div className="admin-image-placeholder">未上传封面时将自动读取正文首图</div>
                    )}
                  </AspectRatio>
                  <Text c="dimmed" size="xs">
                    封面会以铺满裁剪的方式适配卡片与详情页头图。
                  </Text>
                </Stack>
              </div>

              <SimpleGrid cols={{ base: 1, sm: 2 }} mt="lg" spacing="md">
                <NumberInput
                  label="排序"
                  min={0}
                  onChange={(value) => setForm((current) => ({ ...current, sortOrder: Number(value) || 0 }))}
                  value={form.sortOrder}
                />
                <Text className="admin-form-section-note">
                  强调色会根据所属导航自动匹配；开启首页推荐后，系统也会自动同步到对应首页板块。
                </Text>
              </SimpleGrid>

              <SimpleGrid cols={{ base: 1, sm: 2 }} mt="md" spacing="md">
                <Switch
                  checked={form.isPinned}
                  label="置顶内容"
                  onChange={(event) => {
                    const { checked } = event.currentTarget;
                    setForm((current) => ({ ...current, isPinned: checked }));
                  }}
                />
                <Switch
                  checked={form.isRecommended}
                  label="推荐到首页"
                  description={
                    recommendedHomeSection
                      ? `开启后将自动同步到 ${getLabel(homeSectionLabels, recommendedHomeSection, "首页推荐区")}`
                      : "开启后将自动同步到对应首页板块"
                  }
                  onChange={(event) => {
                    const { checked } = event.currentTarget;
                    setForm((current) => ({
                      ...current,
                      isRecommended: checked,
                      homeSection: checked ? recommendedHomeSection : ""
                    }));
                  }}
                />
              </SimpleGrid>
            </div>

            <Divider />

            <div className="admin-detail-section">
              <Text className="admin-section-title">富文本正文</Text>
              <div className="admin-editor-block">
                <RichTextEditor
                  onChange={(value) => setForm((current) => ({ ...current, bodyHtml: value }))}
                  value={form.bodyHtml}
                />
              </div>
            </div>

            <Group justify="space-between">
              <div>
                {form.id ? (
                  <Button
                    color="red"
                    leftSection={<IconTrash size={16} />}
                    onClick={() => handleDelete(form.id, form.title)}
                    variant="light"
                  >
                    删除当前内容
                  </Button>
                ) : null}
              </div>

              <Group gap="sm">
                <Button onClick={() => setDrawerOpened(false)} variant="default">
                  取消
                </Button>
                <Button loading={saving} type="submit">
                  {form.id ? "保存内容" : "创建内容"}
                </Button>
              </Group>
            </Group>
          </Stack>
        </form>
      </Drawer>
    </Stack>
  );
}
