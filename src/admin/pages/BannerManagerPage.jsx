import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  AspectRatio,
  Button,
  FileButton,
  Group,
  Image,
  Select,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Textarea
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconAlertCircle, IconPhotoUp, IconRefresh } from "@tabler/icons-react";
import SimplePagination from "../../components/SimplePagination.jsx";
import { clampPage, getPageCount, paginateItems } from "../../utils/pagination.js";
import AdminPageHeader from "../components/AdminPageHeader.jsx";
import { accentOptions, getAccentMeta } from "../config.js";
import { apiRequest, uploadMedia } from "../services/adminApi.js";

const PAGE_SIZE = 6;

function BannerPreviewCopy({ item, accent }) {
  return (
    <div className="admin-banner-preview-copy" style={{ "--banner-accent": accent.swatch }}>
      <span className="admin-banner-preview-kicker">{item.kicker || "Banner"}</span>
      <strong>{item.title || "未填写标题"}</strong>
      <p>{item.subtitle || "副标题会在这里实时预览，方便直接调整字数与版式节奏。"}</p>
    </div>
  );
}

export default function BannerManagerPage() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState("");
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  async function loadData() {
    setLoading(true);

    try {
      const bannerList = await apiRequest("/api/admin/banners");
      setBanners(bannerList);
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

  function updateBannerField(key, field, value) {
    setBanners((current) =>
      current.map((item) => (item.key === key ? { ...item, [field]: value } : item))
    );
  }

  async function handleUpload(file, key) {
    if (!file) {
      return;
    }

    try {
      const media = await uploadMedia(file, `${key}-banner`);
      updateBannerField(key, "imageUrl", media.url);
      notifications.show({
        color: "teal",
        title: "上传成功",
        message: "Banner 图片已更新到当前卡片。"
      });
    } catch (uploadError) {
      setError(uploadError.message);
    }
  }

  async function handleSave(item) {
    setSavingKey(item.key);

    try {
      await apiRequest(`/api/admin/banners/${item.key}`, {
        method: "PUT",
        body: JSON.stringify(item)
      });
      await loadData();
      notifications.show({
        color: "teal",
        title: "保存成功",
        message: `${item.title || item.key} 已同步到数据库。`
      });
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSavingKey("");
    }
  }

  const totalPages = useMemo(() => getPageCount(banners.length, PAGE_SIZE), [banners.length]);
  const currentPage = useMemo(() => clampPage(page, totalPages), [page, totalPages]);
  const pagedBanners = useMemo(
    () => paginateItems(banners, currentPage, PAGE_SIZE),
    [banners, currentPage]
  );

  useEffect(() => {
    setPage((current) => clampPage(current, totalPages));
  }, [totalPages]);

  return (
    <Stack gap="lg">
      <AdminPageHeader
        eyebrow="Banner"
        title="Banner 管理"
        description="以卡片形式直接预览并编辑首页、列表页和详情页 Banner，图片、文案和主题色会在当前卡片内实时反映。"
        actions={
          <Button leftSection={<IconRefresh size={16} />} onClick={loadData} variant="default">
            刷新
          </Button>
        }
      />

      {error ? (
        <Alert color="red" icon={<IconAlertCircle size={16} />} radius="lg" variant="light">
          {error}
        </Alert>
      ) : null}

      <SimpleGrid cols={{ base: 1, lg: 2, xl: 3 }} spacing="lg">
        {loading
          ? Array.from({ length: 6 }).map((_, index) => (
              <div className="admin-banner-card admin-banner-card--editor is-loading" key={index}>
                <Text c="dimmed" size="sm">
                  正在加载 Banner...
                </Text>
              </div>
            ))
          : pagedBanners.map((item) => {
              const accent = getAccentMeta(item.accent);

              return (
                <div className="admin-banner-card admin-banner-card--editor" key={item.key}>
                  <AspectRatio className="admin-banner-figure admin-banner-figure--editor" ratio={16 / 9}>
                    {item.imageUrl ? (
                      <>
                        <Image alt={item.title || item.key} src={item.imageUrl} />
                        <BannerPreviewCopy accent={accent} item={item} />
                      </>
                    ) : (
                      <div className="admin-image-placeholder">请上传 Banner 图片</div>
                    )}
                  </AspectRatio>

                  <div className="admin-banner-card-head">
                    <div className="admin-banner-card-copy">
                      <Text className="admin-banner-card-key" size="xs">
                        {item.key}
                      </Text>
                      <Text className="admin-banner-card-title" size="sm">
                        {item.title || "未填写标题"}
                      </Text>
                    </div>
                    <span className="admin-banner-meta-chip" style={{ "--banner-accent": accent.swatch }}>
                      <span className="admin-banner-accent-dot" />
                      {accent.label}
                    </span>
                  </div>

                  <Stack gap="sm">
                    <TextInput
                      label="Kicker"
                      onChange={(event) => updateBannerField(item.key, "kicker", event.target.value)}
                      value={item.kicker || ""}
                    />
                    <TextInput
                      label="标题"
                      onChange={(event) => updateBannerField(item.key, "title", event.target.value)}
                      value={item.title || ""}
                    />
                    <Textarea
                      autosize
                      label="副标题"
                      minRows={3}
                      onChange={(event) => updateBannerField(item.key, "subtitle", event.target.value)}
                      value={item.subtitle || ""}
                    />
                    <TextInput
                      label="图片地址"
                      onChange={(event) => updateBannerField(item.key, "imageUrl", event.target.value)}
                      value={item.imageUrl || ""}
                    />
                    <Select
                      comboboxProps={{ withinPortal: true, zIndex: 360 }}
                      data={accentOptions.map((option) => ({
                        value: option.value,
                        label: option.label
                      }))}
                      label="主题色"
                      onChange={(value) => updateBannerField(item.key, "accent", value || "blue")}
                      value={item.accent || "blue"}
                    />
                  </Stack>

                  <Group className="admin-banner-actions" justify="space-between" mt="sm">
                    <FileButton accept="image/*" onChange={(file) => handleUpload(file, item.key)}>
                      {(props) => (
                        <Button {...props} leftSection={<IconPhotoUp size={16} />} variant="default">
                          上传图片
                        </Button>
                      )}
                    </FileButton>

                    <Button loading={savingKey === item.key} onClick={() => handleSave(item)}>
                      保存
                    </Button>
                  </Group>
                </div>
              );
            })}
      </SimpleGrid>

      {!loading && banners.length > 0 ? (
        <SimplePagination
          currentPage={currentPage}
          onChange={setPage}
          totalPages={totalPages}
          variant="admin"
        />
      ) : null}
    </Stack>
  );
}
