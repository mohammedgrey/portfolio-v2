import type { InterestItem } from "@/types/common";
import { Text, View } from "@react-pdf/renderer";
import { type FC } from "react";
import type { UsePdfStylesReturn } from "../hooks/usePdfStyles";

interface PdfInterestItemProps {
  interest: InterestItem;
  styleUtils: UsePdfStylesReturn;
}

const PdfInterestItem: FC<PdfInterestItemProps> = ({
  interest,
  styleUtils,
}) => {
  const { styles, colors, fontSizes, fontWeights } = styleUtils;

  return (
    <View wrap={false} style={{ ...styles.column, gap: 2 }}>
      <Text
        style={{
          ...styles.text,
          fontSize: fontSizes.small,
          fontWeight: fontWeights.semiBold,
          color: colors.text.title,
        }}
      >
        {interest.title}
      </Text>
      <Text
        style={{
          ...styles.text,
          fontSize: fontSizes.small,
          lineHeight: 1.45,
          color: colors.text.body,
        }}
      >
        {interest.description}
      </Text>
    </View>
  );
};

export default PdfInterestItem;
