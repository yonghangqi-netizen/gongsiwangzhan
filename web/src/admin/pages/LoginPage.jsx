import { useState } from "react";
import { Alert, Badge, Button, Group, Paper, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { IconAlertCircle, IconLock, IconSparkles } from "@tabler/icons-react";
import { login } from "../services/adminApi.js";

export default function LoginPage({ onLogin, siteSettings }) {
  const [form, setForm] = useState({
    username: "admin",
    password: "Admin@123456"
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const siteName = siteSettings?.siteName || "站点";

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const session = await login(form.username, form.password);
      onLogin(session);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="admin-login-shell">
      <div className="admin-login-grid">
        <div className="admin-login-copy">
          <Badge color="blue" leftSection={<IconSparkles size={12} />} variant="light">
            独立登录页
          </Badge>
          <Title c="white" order={1}>
            进入 {siteName} 后台
          </Title>
          <Text className="admin-login-copy-text">
            统一管理导航、Banner、模板、案例、全景和新闻内容，后续功能接口和数据库能力也都从这里扩展。
          </Text>

          <Stack gap="sm">
            <div className="admin-login-feature">
              <IconSparkles size={18} stroke={1.8} />
              <div>
                <strong>紧凑式工作台</strong>
                <p>暗色导航 + 白色主体，适合高频内容维护。</p>
              </div>
            </div>
            <div className="admin-login-feature">
              <IconLock size={18} stroke={1.8} />
              <div>
                <strong>独立登录鉴权</strong>
                <p>Node.js API、JWT 会话和 SQLite 数据已接入。</p>
              </div>
            </div>
          </Stack>
        </div>

        <Paper className="admin-login-card" p="xl">
          <form onSubmit={handleSubmit}>
            <Stack gap="md">
              <div>
                <Title order={3}>管理员登录</Title>
                <Text c="dimmed" mt={4} size="sm">
                  默认已填充演示账号，登录后可直接查看当前后台结构。
                </Text>
              </div>

              <TextInput
                label="用户名"
                onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
                placeholder="请输入用户名"
                value={form.username}
              />

              <PasswordInput
                label="密码"
                onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                placeholder="请输入密码"
                value={form.password}
              />

              {error ? (
                <Alert color="red" icon={<IconAlertCircle size={16} />} radius="md" variant="light">
                  {error}
                </Alert>
              ) : null}

              <Button fullWidth loading={submitting} size="md" type="submit">
                登录后台
              </Button>

              <Group justify="space-between">
                <Text c="dimmed" size="sm">
                  Demo 账号
                </Text>
                <Text fw={600} size="sm">
                  admin / Admin@123456
                </Text>
              </Group>
            </Stack>
          </form>
        </Paper>
      </div>
    </div>
  );
}
