import { useEffect, useState } from "react";
import {
  Button,
  FileButton,
  Group,
  Modal,
  SegmentedControl,
  Stack,
  Text,
  Textarea
} from "@mantine/core";
import { RichTextEditor as MantineRichTextEditor } from "@mantine/tiptap";
import Image from "@tiptap/extension-image";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  IconCode,
  IconFileImport,
  IconMarkdown,
  IconRefresh
} from "@tabler/icons-react";
import { marked } from "marked";

marked.setOptions({
  breaks: true,
  gfm: true
});

function inferSourceMode(fileName = "") {
  const normalized = String(fileName).toLowerCase();
  return normalized.endsWith(".html") || normalized.endsWith(".htm") ? "html" : "markdown";
}

function toHtml(source, mode) {
  const text = String(source || "").trim();

  if (!text) {
    return "";
  }

  return mode === "html" ? text : String(marked.parse(text));
}

export default function RichTextEditor({ value, onChange, compact = false, fillHeight = false }) {
  const [opened, setOpened] = useState(false);
  const [sourceMode, setSourceMode] = useState("html");
  const [sourceValue, setSourceValue] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({
        allowBase64: true,
        inline: false
      })
    ],
    content: value || "",
    immediatelyRender: false,
    onUpdate: ({ editor: currentEditor }) => {
      onChange(currentEditor.getHTML());
    }
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "", false);
    }
  }, [editor, value]);

  function openSourceModal(mode) {
    setSourceMode(mode);
    setSourceValue(mode === "html" ? editor?.getHTML() || value || "" : "");
    setOpened(true);
  }

  async function handleImport(file) {
    if (!file) {
      return;
    }

    const nextSource = await file.text();
    setSourceMode(inferSourceMode(file.name));
    setSourceValue(nextSource);
    setOpened(true);
  }

  function applySource() {
    if (!editor) {
      return;
    }

    const html = toHtml(sourceValue, sourceMode);
    editor.commands.setContent(html, false);
    onChange(html);
    setOpened(false);
  }

  function resetSource() {
    setSourceValue(sourceMode === "html" ? editor?.getHTML() || value || "" : "");
  }

  return (
    <>
      <Stack gap={compact ? 8 : 10} h={fillHeight ? "100%" : undefined}>
        <Group
          className={`admin-rich-editor-sourcebar ${compact ? "admin-rich-editor-sourcebar--compact" : ""}`}
          justify="space-between"
        >
          <Group gap={compact ? 6 : "xs"}>
            <Button
              leftSection={<IconCode size={compact ? 13 : 14} />}
              onClick={() => openSourceModal("html")}
              size="xs"
              variant="default"
            >
              HTML
            </Button>
            <Button
              leftSection={<IconMarkdown size={compact ? 13 : 14} />}
              onClick={() => openSourceModal("markdown")}
              size="xs"
              variant="default"
            >
              Markdown
            </Button>
            <FileButton
              accept=".md,.markdown,.html,.htm,.txt,text/markdown,text/html"
              onChange={handleImport}
            >
              {(props) => (
                <Button
                  {...props}
                  leftSection={<IconFileImport size={compact ? 13 : 14} />}
                  size="xs"
                  variant="default"
                >
                  导入文件
                </Button>
              )}
            </FileButton>
          </Group>

          {!compact ? (
            <Text className="admin-rich-editor-note" size="xs">
              支持 HTML 代码、Markdown 粘贴，以及 `.md` / `.html` 文件导入。
            </Text>
          ) : null}
        </Group>

        <MantineRichTextEditor
          className={`admin-rich-editor ${compact ? "admin-rich-editor--compact" : ""} ${fillHeight ? "admin-rich-editor--fill" : ""}`}
          editor={editor}
        >
          <MantineRichTextEditor.Toolbar sticky stickyOffset={compact ? 84 : 96}>
            <MantineRichTextEditor.ControlsGroup>
              <MantineRichTextEditor.Bold />
              <MantineRichTextEditor.Italic />
              {!compact ? <MantineRichTextEditor.Strikethrough /> : null}
              <MantineRichTextEditor.ClearFormatting />
            </MantineRichTextEditor.ControlsGroup>

            <MantineRichTextEditor.ControlsGroup>
              <MantineRichTextEditor.H2 />
              {!compact ? <MantineRichTextEditor.H3 /> : null}
              <MantineRichTextEditor.Blockquote />
            </MantineRichTextEditor.ControlsGroup>

            <MantineRichTextEditor.ControlsGroup>
              <MantineRichTextEditor.BulletList />
              <MantineRichTextEditor.OrderedList />
            </MantineRichTextEditor.ControlsGroup>

            <MantineRichTextEditor.ControlsGroup>
              <MantineRichTextEditor.Undo />
              <MantineRichTextEditor.Redo />
            </MantineRichTextEditor.ControlsGroup>
          </MantineRichTextEditor.Toolbar>

          <MantineRichTextEditor.Content />
        </MantineRichTextEditor>
      </Stack>

      <Modal
        className="admin-modal"
        onClose={() => setOpened(false)}
        opened={opened}
        size="lg"
        title={sourceMode === "html" ? "导入 HTML 内容" : "导入 Markdown 内容"}
      >
        <Stack gap="md">
          <SegmentedControl
            data={[
              { label: "HTML", value: "html" },
              { label: "Markdown", value: "markdown" }
            ]}
            onChange={setSourceMode}
            value={sourceMode}
          />

          <Textarea
            autosize
            className="admin-source-textarea"
            minRows={16}
            onChange={(event) => setSourceValue(event.target.value)}
            placeholder={
              sourceMode === "html"
                ? "粘贴 HTML 代码，支持图片标签。"
                : "粘贴 Markdown 内容，保存时会自动转换为富文本 HTML。"
            }
            value={sourceValue}
          />

          <Group justify="space-between">
            <Group gap="xs">
              <FileButton
                accept=".md,.markdown,.html,.htm,.txt,text/markdown,text/html"
                onChange={handleImport}
              >
                {(props) => (
                  <Button
                    {...props}
                    leftSection={<IconFileImport size={14} />}
                    variant="default"
                  >
                    重新导入
                  </Button>
                )}
              </FileButton>
              <Button
                leftSection={<IconRefresh size={14} />}
                onClick={resetSource}
                variant="subtle"
              >
                重置
              </Button>
            </Group>

            <Group gap="sm">
              <Button onClick={() => setOpened(false)} variant="default">
                取消
              </Button>
              <Button onClick={applySource}>替换正文</Button>
            </Group>
          </Group>
        </Stack>
      </Modal>
    </>
  );
}
