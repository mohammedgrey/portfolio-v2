import { Image, Text, View } from "@react-pdf/renderer";
import { Children, type FC, type ReactNode } from "react";
import type { UsePdfStylesReturn } from "../hooks/usePdfStyles";

interface PdfSectionProps {
  title: string;
  children: ReactNode;
  styleUtils: UsePdfStylesReturn;
  iconSrc?: string;
  itemGap?: number;
}

const PdfSection: FC<PdfSectionProps> = ({
  title,
  children,
  styleUtils,
  iconSrc,
  itemGap = 6,
}) => {
  const [firstItem, ...otherItems] = Children.toArray(children);
  const { styles, colors, fontSizes, fontWeights } = styleUtils;

  // Items sit directly in the section so each one can move to the next page.
  // react-pdf squashes a nested list when none of its items fit the page.
  return (
    <View style={{ ...styles.column, gap: itemGap }}>
      {/* The title stays with the first item */}
      <View wrap={false} style={{ ...styles.column, gap: 10 }}>
        {/* Section Title */}
        <View
          style={{
            borderBottom: `1px solid ${colors.border}`,
            paddingBottom: 5,
            marginBottom: 4,
            width: "100%",
          }}
        >
          <View style={{ ...styles.row, alignItems: "center", gap: 6 }}>
            {iconSrc && (
              <Image
                src={iconSrc}
                style={{ width: 11, height: 11, objectFit: "contain" }}
              />
            )}
            <Text
              style={{
                ...styles.text,
                fontSize: fontSizes.large,
                fontWeight: fontWeights.semiBold,
                color: colors.text.body,
                letterSpacing: 0.4,
              }}
            >
              {title}
            </Text>
          </View>
        </View>
        {firstItem}
      </View>
      {otherItems}
    </View>
  );
};

export default PdfSection;
