import { useEffect, useState } from "react";
import {
  ActionIcon,
  Alert,
  Button,
  Drawer,
  FileButton,
  Group,
  Image,
  SimpleGrid,
  Stack,
  TagsInput,
  Text,
  TextInput,
  Textarea
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import {
  IconAlertCircle,
  IconDeviceFloppy,
  IconEdit,
  IconPhotoUp,
  IconPlus,
  IconRefresh,
  IconTrash
} from "@tabler/icons-react";
import AdminPageHeader from "../components/AdminPageHeader.jsx";
import { apiRequest, uploadMedia } from "../services/adminApi.js";

const emptyStat = { label: "", value: "" };
const emptyStrength = { title: "", description: "" };
const emptyTeamMember = { name: "", role: "", avatar: "", description: "" };

const emptyForm = {
  siteName: "",
  companyName: "",
  logoUrl: "",
  siteDescription: "",
  footerText: "",
  copyrightText: "",
  icpText: "",
  contactPhone: "",
  contactEmail: "",
  contactAddress: "",
  contactPerson: "",
  contactWeChat: "",
  contactHours: "",
  seoTitle: "",
  seoKeywords: "",
  seoDescription: "",
  aboutKicker: "",
  aboutTitle: "",
  aboutIntro: "",
  aboutStats: [emptyStat],
  aboutStrengths: [emptyStrength],
  aboutTeam: [emptyTeamMember],
  quickFacts: [emptyStat],
  footerServices: []
};

const drawerTitles = {
  brand: "编辑品牌信息",
  contact: "编辑联系方式",
  footer: "编辑页脚与摘要",
  seo: "编辑 SEO 信息",
  about: "编辑关于我们文案",
  aboutStats: "编辑关于统计",
  strengths: "编辑核心优势",
  team: "编辑核心团队"
};

function normalizeSettingsData(data = {}) {
  return {
    ...emptyForm,
    ...data,
    aboutStats: normalizeArray(data?.aboutStats, emptyStat),
    aboutStrengths: normalizeArray(data?.aboutStrengths, emptyStrength),
    aboutTeam: normalizeArray(data?.aboutTeam, emptyTeamMember),
    quickFacts: normalizeArray(data?.quickFacts, emptyStat),
    footerServices: Array.isArray(data?.footerServices) ? data.footerServices : []
  };
}

function normalizeArray(items, fallback) {
  return items?.length ? items : [fallback];
}

function displayValue(value) {
  const normalized = String(value ?? "").trim();
  return normalized || "未设置";
}

function listItems(items = [], formatter) {
  return items.filter(Boolean).map(formatter).filter(Boolean);
}

function SummarySection({ title, note, rows, onEdit }) {
  const chips = rows
    .filter((row) => String(row.value ?? "").trim())
    .map((row) => ({
      label: `${row.label}：${row.value}`
    }));
  const visibleChips = chips.slice(0, 3);
  const hiddenCount = Math.max(chips.length - visibleChips.length, 0);

  return (
    <section className="admin-settings-category">
      <div className="admin-settings-category-head">
        <div className="admin-settings-category-titlebox" title={note}>
          <Text className="admin-section-title">{title}</Text>
        </div>

        <Button leftSection={<IconEdit size={14} />} onClick={onEdit} size="xs" type="button" variant="subtle">
          编辑
        </Button>
      </div>

      <div className="admin-settings-chipline">
        {visibleChips.length ? (
          visibleChips.map((chip, index) => (
            <span className="admin-settings-chip" key={`${title}-chip-${index}`} title={chip.label}>
              {chip.label}
            </span>
          ))
        ) : (
          <span className="admin-settings-chip is-empty">未设置内容</span>
        )}

        {hiddenCount ? <span className="admin-settings-chip is-count">+{hiddenCount}</span> : null}
      </div>
    </section>
  );
}

function InlineFieldRow({ children }) {
  return <div className="admin-settings-editor-row">{children}</div>;
}

export default function SiteSettingsPage() {
  const [savedForm, setSavedForm] = useState(emptyForm);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);

    try {
      const data = await apiRequest("/api/admin/site-settings");
      const normalized = normalizeSettingsData(data);
      setSavedForm(normalized);
      setForm(normalized);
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

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function updateArrayItem(field, index, key, value) {
    setForm((current) => ({
      ...current,
      [field]: current[field].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item
      )
    }));
  }

  function addArrayItem(field, template) {
    setForm((current) => ({
      ...current,
      [field]: [...current[field], { ...template }]
    }));
  }

  function removeArrayItem(field, index) {
    setForm((current) => {
      const nextItems = current[field].filter((_, itemIndex) => itemIndex !== index);

      return {
        ...current,
        [field]:
          nextItems.length
            ? nextItems
            : [
                {
                  ...(field === "aboutTeam"
                    ? emptyTeamMember
                    : field === "aboutStrengths"
                      ? emptyStrength
                      : emptyStat)
                }
              ]
      };
    });
  }

  async function handleUpload(file) {
    if (!file) {
      return;
    }

    try {
      const media = await uploadMedia(file, `site-logo-${file.name}`);
      updateField("logoUrl", media.url);
      notifications.show({
        color: "teal",
        title: "上传成功",
        message: "站点 LOGO 已更新"
      });
    } catch (uploadError) {
      setError(uploadError.message);
    }
  }

  async function handleSubmit(event) {
    event?.preventDefault?.();
    setSaving(true);
    setError("");

    try {
      const payload = {
        ...form,
        aboutStats: (form.aboutStats || []).filter((item) => item.label || item.value),
        aboutStrengths: (form.aboutStrengths || []).filter((item) => item.title || item.description),
        aboutTeam: (form.aboutTeam || []).filter((item) => item.name || item.role || item.description),
        quickFacts: (form.quickFacts || []).filter((item) => item.label || item.value),
        footerServices: (form.footerServices || []).filter(Boolean)
      };

      const saved = await apiRequest("/api/admin/site-settings", {
        method: "PUT",
        body: JSON.stringify(payload)
      });

      const normalized = normalizeSettingsData(saved);
      setSavedForm(normalized);
      setForm(normalized);

      notifications.show({
        color: "teal",
        title: "保存成功",
        message: "站点设置已更新"
      });

      const updateStamp = String(Date.now());
      localStorage.setItem("vr_digital_site_settings_updated_at", updateStamp);
      window.dispatchEvent(
        new CustomEvent("site-settings-updated", {
          detail: normalized
        })
      );
      return true;
    } catch (submitError) {
      setError(submitError.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function saveAndClose() {
    const ok = await handleSubmit();

    if (ok) {
      setActiveSection("");
    }
  }

  function openSection(section) {
    setForm(normalizeSettingsData(savedForm));
    setActiveSection(section);
  }

  function closeSection() {
    setForm(normalizeSettingsData(savedForm));
    setActiveSection("");
  }

  const brandRows = [
    { label: "站点名称", value: displayValue(savedForm.siteName) },
    { label: "公司名称", value: displayValue(savedForm.companyName) },
    { label: "LOGO", value: savedForm.logoUrl ? "已设置" : "未设置" },
    { label: "站点简介", value: displayValue(savedForm.siteDescription) }
  ];

  const contactRows = [
    { label: "联系电话", value: displayValue(savedForm.contactPhone) },
    { label: "联系邮箱", value: displayValue(savedForm.contactEmail) },
    { label: "联系人", value: displayValue(savedForm.contactPerson) },
    { label: "微信", value: displayValue(savedForm.contactWeChat) },
    { label: "服务时间", value: displayValue(savedForm.contactHours) },
    { label: "联系地址", value: displayValue(savedForm.contactAddress) }
  ];

  const footerRows = [
    { label: "页脚说明", value: displayValue(savedForm.footerText) },
    { label: "版权文案", value: displayValue(savedForm.copyrightText) },
    { label: "备案信息", value: displayValue(savedForm.icpText) },
    {
      label: "页脚服务标签",
      value: savedForm.footerServices?.length ? savedForm.footerServices.join(" / ") : "未设置"
    },
    {
      label: "页脚摘要数据",
      value: listItems(savedForm.quickFacts, (item) => (item.label || item.value ? `${item.label} ${item.value}`.trim() : ""))
        .join(" / ") || "未设置"
    }
  ];

  const seoRows = [
    { label: "SEO 标题", value: displayValue(savedForm.seoTitle) },
    { label: "SEO 关键词", value: displayValue(savedForm.seoKeywords) },
    { label: "SEO 描述", value: displayValue(savedForm.seoDescription) }
  ];

  const aboutRows = [
    { label: "页面 Kicker", value: displayValue(savedForm.aboutKicker) },
    { label: "页面标题", value: displayValue(savedForm.aboutTitle) },
    { label: "公司简介", value: displayValue(savedForm.aboutIntro) }
  ];

  const statsRows = listItems(savedForm.aboutStats, (item, index) =>
    item.label || item.value
      ? {
          label: item.label || `统计 ${index + 1}`,
          value: displayValue(item.value)
        }
      : null
  );

  const strengthRows = listItems(savedForm.aboutStrengths, (item, index) =>
    item.title || item.description
      ? {
          label: item.title || `优势 ${index + 1}`,
          value: displayValue(item.description)
        }
      : null
  );

  const teamRows = listItems(savedForm.aboutTeam, (item, index) =>
    item.name || item.role || item.description
      ? {
          label: `${item.name || `成员 ${index + 1}`}${item.role ? ` / ${item.role}` : ""}`,
          value: item.description || item.avatar || "已设置"
        }
      : null
  );

  function renderDrawerContent() {
    if (activeSection === "brand") {
      return (
        <Stack gap="md">
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
            <TextInput disabled={loading} label="站点名称" onChange={(event) => updateField("siteName", event.target.value)} value={form.siteName} />
            <TextInput
              disabled={loading}
              label="公司名称"
              onChange={(event) => updateField("companyName", event.target.value)}
              value={form.companyName}
            />
          </SimpleGrid>

          <TextInput
            disabled={loading}
            label="站点简介"
            onChange={(event) => updateField("siteDescription", event.target.value)}
            value={form.siteDescription}
          />

          <TextInput
            disabled={loading}
            label="LOGO 地址"
            onChange={(event) => updateField("logoUrl", event.target.value)}
            value={form.logoUrl}
          />

          <Group align="flex-start" gap="md">
            <FileButton accept="image/*" onChange={handleUpload}>
              {(props) => (
                <Button {...props} leftSection={<IconPhotoUp size={16} />} type="button" variant="default">
                  上传 LOGO
                </Button>
              )}
            </FileButton>

            <div className="admin-logo-preview">
              {form.logoUrl ? (
                <Image alt={form.siteName || "站点 LOGO"} fit="contain" h={56} src={form.logoUrl} w={180} />
              ) : (
                <span>未设置 LOGO</span>
              )}
            </div>
          </Group>
        </Stack>
      );
    }

    if (activeSection === "contact") {
      return (
        <Stack gap="md">
          <SimpleGrid cols={{ base: 1, md: 3 }} spacing="md">
            <TextInput disabled={loading} label="联系电话" onChange={(event) => updateField("contactPhone", event.target.value)} value={form.contactPhone} />
            <TextInput disabled={loading} label="联系邮箱" onChange={(event) => updateField("contactEmail", event.target.value)} value={form.contactEmail} />
            <TextInput disabled={loading} label="联系人" onChange={(event) => updateField("contactPerson", event.target.value)} value={form.contactPerson} />
          </SimpleGrid>

          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
            <TextInput disabled={loading} label="微信 / 企业微信" onChange={(event) => updateField("contactWeChat", event.target.value)} value={form.contactWeChat} />
            <TextInput disabled={loading} label="服务时间" onChange={(event) => updateField("contactHours", event.target.value)} value={form.contactHours} />
          </SimpleGrid>

          <TextInput disabled={loading} label="联系地址" onChange={(event) => updateField("contactAddress", event.target.value)} value={form.contactAddress} />
        </Stack>
      );
    }

    if (activeSection === "footer") {
      return (
        <Stack gap="md">
          <Textarea
            disabled={loading}
            label="页脚说明"
            minRows={3}
            onChange={(event) => updateField("footerText", event.target.value)}
            value={form.footerText}
          />

          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
            <TextInput disabled={loading} label="版权文案" onChange={(event) => updateField("copyrightText", event.target.value)} value={form.copyrightText} />
            <TextInput disabled={loading} label="备案信息" onChange={(event) => updateField("icpText", event.target.value)} value={form.icpText} />
          </SimpleGrid>

          <TagsInput
            disabled={loading}
            label="页脚服务标签"
            onChange={(value) => updateField("footerServices", value)}
            placeholder="输入后回车"
            value={form.footerServices}
          />

          <div className="admin-settings-editor-block">
            <div className="admin-inline-list-head">
              <Text className="admin-section-subtitle">页脚摘要数据</Text>
              <Button leftSection={<IconPlus size={16} />} onClick={() => addArrayItem("quickFacts", emptyStat)} size="xs" type="button" variant="subtle">
                添加
              </Button>
            </div>

            <Stack gap="sm">
              {form.quickFacts.map((item, index) => (
                <InlineFieldRow key={`quick-fact-${index}`}>
                  <TextInput
                    disabled={loading}
                    label="名称"
                    onChange={(event) => updateArrayItem("quickFacts", index, "label", event.target.value)}
                    value={item.label}
                  />
                  <TextInput
                    disabled={loading}
                    label="数值"
                    onChange={(event) => updateArrayItem("quickFacts", index, "value", event.target.value)}
                    value={item.value}
                  />
                  <ActionIcon color="red" onClick={() => removeArrayItem("quickFacts", index)} type="button" variant="subtle">
                    <IconTrash size={16} />
                  </ActionIcon>
                </InlineFieldRow>
              ))}
            </Stack>
          </div>
        </Stack>
      );
    }

    if (activeSection === "seo") {
      return (
        <Stack gap="md">
          <TextInput disabled={loading} label="SEO 标题" onChange={(event) => updateField("seoTitle", event.target.value)} value={form.seoTitle} />
          <TextInput disabled={loading} label="SEO 关键词" onChange={(event) => updateField("seoKeywords", event.target.value)} value={form.seoKeywords} />
          <Textarea
            disabled={loading}
            label="SEO 描述"
            minRows={3}
            onChange={(event) => updateField("seoDescription", event.target.value)}
            value={form.seoDescription}
          />
        </Stack>
      );
    }

    if (activeSection === "about") {
      return (
        <Stack gap="md">
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
            <TextInput disabled={loading} label="页面 Kicker" onChange={(event) => updateField("aboutKicker", event.target.value)} value={form.aboutKicker} />
            <TextInput disabled={loading} label="页面标题" onChange={(event) => updateField("aboutTitle", event.target.value)} value={form.aboutTitle} />
          </SimpleGrid>

          <Textarea
            disabled={loading}
            label="公司简介"
            minRows={6}
            onChange={(event) => updateField("aboutIntro", event.target.value)}
            value={form.aboutIntro}
          />
        </Stack>
      );
    }

    if (activeSection === "aboutStats") {
      return (
        <div className="admin-settings-editor-block">
          <div className="admin-inline-list-head">
            <Text className="admin-section-subtitle">统计数据</Text>
            <Button leftSection={<IconPlus size={16} />} onClick={() => addArrayItem("aboutStats", emptyStat)} size="xs" type="button" variant="subtle">
              添加
            </Button>
          </div>

          <Stack gap="sm">
            {form.aboutStats.map((item, index) => (
              <InlineFieldRow key={`about-stat-${index}`}>
                <TextInput
                  disabled={loading}
                  label="名称"
                  onChange={(event) => updateArrayItem("aboutStats", index, "label", event.target.value)}
                  value={item.label}
                />
                <TextInput
                  disabled={loading}
                  label="数值"
                  onChange={(event) => updateArrayItem("aboutStats", index, "value", event.target.value)}
                  value={item.value}
                />
                <ActionIcon color="red" onClick={() => removeArrayItem("aboutStats", index)} type="button" variant="subtle">
                  <IconTrash size={16} />
                </ActionIcon>
              </InlineFieldRow>
            ))}
          </Stack>
        </div>
      );
    }

    if (activeSection === "strengths") {
      return (
        <div className="admin-settings-editor-block">
          <div className="admin-inline-list-head">
            <Text className="admin-section-subtitle">核心优势</Text>
            <Button leftSection={<IconPlus size={16} />} onClick={() => addArrayItem("aboutStrengths", emptyStrength)} size="xs" type="button" variant="subtle">
              添加
            </Button>
          </div>

          <Stack gap="sm">
            {form.aboutStrengths.map((item, index) => (
              <InlineFieldRow key={`about-strength-${index}`}>
                <TextInput
                  disabled={loading}
                  label="标题"
                  onChange={(event) => updateArrayItem("aboutStrengths", index, "title", event.target.value)}
                  value={item.title}
                />
                <Textarea
                  autosize
                  disabled={loading}
                  label="描述"
                  minRows={2}
                  onChange={(event) => updateArrayItem("aboutStrengths", index, "description", event.target.value)}
                  value={item.description}
                />
                <ActionIcon color="red" onClick={() => removeArrayItem("aboutStrengths", index)} type="button" variant="subtle">
                  <IconTrash size={16} />
                </ActionIcon>
              </InlineFieldRow>
            ))}
          </Stack>
        </div>
      );
    }

    if (activeSection === "team") {
      return (
        <div className="admin-settings-editor-block">
          <div className="admin-inline-list-head">
            <Text className="admin-section-subtitle">核心团队</Text>
            <Button leftSection={<IconPlus size={16} />} onClick={() => addArrayItem("aboutTeam", emptyTeamMember)} size="xs" type="button" variant="subtle">
              添加
            </Button>
          </div>

          <Stack gap="sm">
            {form.aboutTeam.map((item, index) => (
              <div className="admin-settings-team-item" key={`about-team-${index}`}>
                <SimpleGrid cols={{ base: 1, md: 3 }} spacing="md">
                  <TextInput
                    disabled={loading}
                    label="姓名"
                    onChange={(event) => updateArrayItem("aboutTeam", index, "name", event.target.value)}
                    value={item.name}
                  />
                  <TextInput
                    disabled={loading}
                    label="职位"
                    onChange={(event) => updateArrayItem("aboutTeam", index, "role", event.target.value)}
                    value={item.role}
                  />
                  <TextInput
                    disabled={loading}
                    label="头像地址"
                    onChange={(event) => updateArrayItem("aboutTeam", index, "avatar", event.target.value)}
                    value={item.avatar}
                  />
                </SimpleGrid>

                <Group align="flex-end" gap="sm" mt="sm" wrap="nowrap">
                  <Textarea
                    autosize
                    disabled={loading}
                    label="简介"
                    minRows={2}
                    onChange={(event) => updateArrayItem("aboutTeam", index, "description", event.target.value)}
                    value={item.description}
                  />
                  <ActionIcon color="red" onClick={() => removeArrayItem("aboutTeam", index)} type="button" variant="subtle">
                    <IconTrash size={16} />
                  </ActionIcon>
                </Group>
              </div>
            ))}
          </Stack>
        </div>
      );
    }

    return null;
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="lg">
        <AdminPageHeader
          eyebrow="Settings"
          title="站点设置"
          description="按模块维护前台品牌信息、关于我们、联系方式、页脚与 SEO。"
          actions={
            <Group gap="sm">
              <Button leftSection={<IconRefresh size={16} />} onClick={loadData} type="button" variant="default">
                刷新
              </Button>
              <Button leftSection={<IconDeviceFloppy size={16} />} loading={saving} type="submit">
                保存设置
              </Button>
            </Group>
          }
        />

        {error ? (
          <Alert color="red" icon={<IconAlertCircle size={16} />} radius="lg" variant="light">
            {error}
          </Alert>
        ) : null}

        <Text className="admin-form-section-note">
          列表仅展示已保存内容。修改分类后，需要点击保存，前台才会同步更新。
        </Text>

        <div className="admin-settings-board">
          <SummarySection note="站点名称、公司名称、LOGO 和基础简介。" onEdit={() => openSection("brand")} rows={brandRows} title="品牌与基础信息" />
          <SummarySection note="关于我们页与页脚中的联系信息。" onEdit={() => openSection("contact")} rows={contactRows} title="联系方式" />
          <SummarySection note="页脚说明、版权、备案与摘要数据。" onEdit={() => openSection("footer")} rows={footerRows} title="页脚与摘要" />
          <SummarySection note="站点标题、关键词与描述。" onEdit={() => openSection("seo")} rows={seoRows} title="SEO 信息" />
          <SummarySection note="关于我们页主文案与页面抬头。" onEdit={() => openSection("about")} rows={aboutRows} title="关于我们文案" />
          <SummarySection
            note="关于我们页统计数字。"
            onEdit={() => openSection("aboutStats")}
            rows={statsRows.length ? statsRows : [{ label: "统计数据", value: "未设置" }]}
            title="关于统计"
          />
          <SummarySection
            note="首页与关于我们页的优势说明。"
            onEdit={() => openSection("strengths")}
            rows={strengthRows.length ? strengthRows : [{ label: "核心优势", value: "未设置" }]}
            title="核心优势"
          />
          <SummarySection
            note="团队成员资料与头像地址。"
            onEdit={() => openSection("team")}
            rows={teamRows.length ? teamRows : [{ label: "团队成员", value: "未设置" }]}
            title="核心团队"
          />
        </div>

        <Group justify="flex-end">
          <Button leftSection={<IconDeviceFloppy size={16} />} loading={saving} type="submit">
            保存设置
          </Button>
        </Group>

        <Drawer
          className="admin-drawer"
          onClose={closeSection}
          opened={Boolean(activeSection)}
          padding="lg"
          size="56rem"
          title={drawerTitles[activeSection] || "编辑设置"}
        >
          <Stack gap="lg">
            {renderDrawerContent()}

            <Group justify="space-between">
              <Text className="admin-form-section-note">未保存前，列表和前台都不会更新。</Text>
              <Group gap="sm">
                <Button onClick={closeSection} type="button" variant="default">
                  关闭
                </Button>
                <Button leftSection={<IconDeviceFloppy size={16} />} loading={saving} onClick={saveAndClose} type="button">
                  保存并关闭
                </Button>
              </Group>
            </Group>
          </Stack>
        </Drawer>
      </Stack>
    </form>
  );
}
