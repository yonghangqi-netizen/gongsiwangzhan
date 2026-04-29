import { Group, Text, Title } from "@mantine/core";

export default function AdminPageHeader({ eyebrow, title, description, actions, meta }) {
  return (
    <Group className="admin-page-header" justify="space-between" gap="md" wrap="wrap">
      <div className="admin-page-heading">
        {eyebrow ? (
          <Text className="admin-page-eyebrow" size="xs">
            {eyebrow}
          </Text>
        ) : null}
        <div className="admin-page-title-row">
          <Title order={2} size="h4">
            {title}
          </Title>
          {meta ? <div className="admin-page-meta">{meta}</div> : null}
        </div>
        {description ? (
          <Text className="admin-page-description" size="sm">
            {description}
          </Text>
        ) : null}
      </div>
      {actions ? (
        <Group className="admin-page-actions" gap="sm">
          {actions}
        </Group>
      ) : null}
    </Group>
  );
}
