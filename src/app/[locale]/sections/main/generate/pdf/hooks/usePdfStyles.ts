import { StyleSheet } from "@react-pdf/renderer";

const usePdfStyles = () => {
  const isArabic = false; // TODO: determine locale dynamically

  const isRtl = isArabic;

  const colors = {
    primary: "#111111",
    secondary: "#5a6272",

    text: {
      title: "#101828",
      body: "#1f2937",
      caption: "#475467",
    },
    border: "#d7dce3",
    card: "#f8fafc",
    surface: "#eef1f5",
    chipBg: "#f7f8fa",
    chipBorder: "#dde2e8",
    success: "#1fb08d",
    error: "#ef5a5a",
    warning: "#F9A825",
  };

  const fontSizes = {
    extraLarge: 15,
    large: 12,
    medium: 10,
    small: 9,
    extraSmall: 8,
    superSmall: 7,
  };

  const fontWeights = {
    normal: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
  };

  // Nothing may shrink: a page that gets too full would squash its text
  // instead of moving it to the next page.
  const styles = StyleSheet.create({
    page: {
      fontFamily: "Raleway",
      fontSize: fontSizes.medium,
      padding: 24,
      paddingBottom: 44, // Keeps content clear of the footer
      textAlign: isRtl ? "right" : "left",
      backgroundColor: "#fff",
      flexDirection: "column",
      gap: 24,
    },
    text: {
      textAlign: isRtl ? "right" : "left",
      fontWeight: fontWeights.normal,
      color: colors.text.body,
      flexShrink: 0,
    },
    row: {
      flexDirection: isRtl ? "row-reverse" : "row",
      justifyContent: isRtl ? "flex-end" : "flex-start",
      textAlign: isRtl ? "right" : "left",
      gap: 2,
      width: "100%",
      flexShrink: 0,
    },
    column: {
      flexDirection: "column",
      alignItems: isRtl ? "flex-end" : "flex-start",
      gap: 2,
      width: "100%",
      flexShrink: 0,
    },
    tableCol: {
      flex: 1,
      paddingVertical: 8,
    },
    tableHeader: {
      backgroundColor: colors.primary,
      paddingHorizontal: 12,
      paddingVertical: 4,
    },
    tableCell: {
      color: colors.text.body,
    },
    footer: {
      position: "absolute",
      bottom: 14,
      left: 16,
      right: 16,
    },
  });

  return {
    styles,
    colors,
    isRtl,
    fontSizes,
    fontWeights,
  };
};
export default usePdfStyles;

export type UsePdfStylesReturn = ReturnType<typeof usePdfStyles>;
