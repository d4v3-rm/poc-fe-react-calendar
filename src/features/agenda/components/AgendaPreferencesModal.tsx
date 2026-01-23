import {
  GlobalOutlined,
  MoonOutlined,
  SettingOutlined,
  SunOutlined,
} from "@ant-design/icons";
import {
  Button,
  Card,
  Flex,
  Modal,
  Segmented,
  Space,
  Tooltip,
  Typography,
} from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAppearance } from "../../../app/providers/AppearanceContext";
import { normalizeLocale } from "../../../lib/date";
import type { ColorMode } from "../../../theme/antdTheme";
import {
  preferencesModalBodyStyle,
  preferencesSectionCardStyle,
} from "../../../theme/layout";

const AgendaPreferencesModal = () => {
  const { t, i18n } = useTranslation();
  const { mode, setMode } = useAppearance();
  const [open, setOpen] = useState(false);
  const language = normalizeLocale(i18n.resolvedLanguage ?? i18n.language);

  return (
    <>
      <Tooltip title={t("common.preferences")}>
        <Button
          aria-label={t("common.preferences")}
          icon={<SettingOutlined />}
          onClick={() => setOpen(true)}
        />
      </Tooltip>

      <Modal
        open={open}
        onCancel={() => setOpen(false)}
        width={460}
        title={
          <Space size={8}>
            <SettingOutlined />
            <Typography.Text strong>{t("preferences.title")}</Typography.Text>
          </Space>
        }
        styles={{ body: preferencesModalBodyStyle }}
        footer={[
          <Button key="close" onClick={() => setOpen(false)}>
            {t("common.close")}
          </Button>,
        ]}
      >
        <Flex vertical gap={12}>
          <Typography.Text type="secondary">
            {t("preferences.subtitle")}
          </Typography.Text>

          <Card size="small" style={preferencesSectionCardStyle(mode)}>
            <Flex vertical gap={8}>
              <Space size={8}>
                {mode === "dark" ? <MoonOutlined /> : <SunOutlined />}
                <Typography.Text strong>
                  {t("preferences.themeTitle")}
                </Typography.Text>
              </Space>
              <Typography.Text type="secondary">
                {t("preferences.themeDescription")}
              </Typography.Text>
              <Segmented
                block
                value={mode}
                options={[
                  { label: t("theme.light"), value: "light" },
                  { label: t("theme.dark"), value: "dark" },
                ]}
                onChange={(value) => {
                  setMode(value as ColorMode);
                }}
              />
            </Flex>
          </Card>

          <Card size="small" style={preferencesSectionCardStyle(mode)}>
            <Flex vertical gap={8}>
              <Space size={8}>
                <GlobalOutlined />
                <Typography.Text strong>
                  {t("preferences.languageTitle")}
                </Typography.Text>
              </Space>
              <Typography.Text type="secondary">
                {t("preferences.languageDescription")}
              </Typography.Text>
              <Segmented
                block
                value={language}
                options={[
                  { label: t("language.it"), value: "it" },
                  { label: t("language.en"), value: "en" },
                ]}
                onChange={(value) => {
                  void i18n.changeLanguage(value as string);
                }}
              />
            </Flex>
          </Card>
        </Flex>
      </Modal>
    </>
  );
};

export default AgendaPreferencesModal;
