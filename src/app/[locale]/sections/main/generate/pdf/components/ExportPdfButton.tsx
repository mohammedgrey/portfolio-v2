import { Button } from "@/components/ui/button";
import { useAppTranslations } from "@/i18n";
import { AnalyticsEvent, trackEvent } from "@/lib/analytics";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { type FC, useMemo } from "react";
import { CookiesProvider } from "react-cookie";
import { ResumeConfigState } from "../../resumeOptions";
import PdfDocument from "../PdfDocument";

export type ExportPdfButtonProps = Readonly<{
  config: ResumeConfigState;
  disabled?: boolean;
}>;

const ExportPdfButton: FC<ExportPdfButtonProps> = ({ config, disabled }) => {
  const t = useAppTranslations("HomePage");

  const document = useMemo(
    () => (
      <CookiesProvider>
        <PdfDocument config={config} />
      </CookiesProvider>
    ),
    [config],
  );

  // Create a key based on config to force remount when config changes
  const configKey = useMemo(() => JSON.stringify(config), [config]);

  return (
    <PDFDownloadLink
      key={configKey}
      document={document}
      fileName="Resume • Mohammed Dawood.pdf"
      onClick={() =>
        trackEvent(AnalyticsEvent.ResumePdfGenerate, {
          showBio: config.showBio,
          sections: config.sections
            .filter(({ enabled }) => enabled)
            .map(({ id }) => id)
            .join(","),
        })
      }
    >
      {({ loading }) => (
        <Button className="w-full" disabled={disabled || loading}>
          {t("generate.action")}
        </Button>
      )}
    </PDFDownloadLink>
  );
};

export default ExportPdfButton;
