import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { colors, fontSize, radius } from "../theme";

export default function Chip({
  label,
  selected,
  onPress,
  variant = "default",
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  variant?: "default" | "store";
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.chip, variant === "store" && styles.variantStore, selected && styles.chipSelected]}
    >
      <Text style={[styles.text, selected && styles.textSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "#CBC1AE",
  },
  variantStore: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
    borderWidth: 1,
    backgroundColor: "#F6E2D5",
    borderColor: "#D49A7A",
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  text: { fontSize: fontSize.sm, color: colors.text },
  textSelected: { color: colors.onPrimary },
});