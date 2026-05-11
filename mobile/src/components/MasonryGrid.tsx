import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";

type Props<T> = {
  data: T[];
  estimatedAspect: (item: T) => number;
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string;
  gap?: number;
};

export function MasonryGrid<T>({
  data,
  estimatedAspect,
  renderItem,
  keyExtractor,
  gap = 10,
}: Props<T>) {
  const { left, right } = useMemo(() => {
    const l: T[] = [];
    const r: T[] = [];
    let lh = 0;
    let rh = 0;
    for (const item of data) {
      const aspect = estimatedAspect(item) || 1;
      const heightUnits = 1 / aspect;
      if (lh <= rh) {
        l.push(item);
        lh += heightUnits;
      } else {
        r.push(item);
        rh += heightUnits;
      }
    }
    return { left: l, right: r };
  }, [data, estimatedAspect]);

  return (
    <View style={[styles.row, { gap }]}>
      <View style={styles.col}>
        {left.map((item) => (
          <View key={keyExtractor(item)}>{renderItem(item)}</View>
        ))}
      </View>
      <View style={styles.col}>
        {right.map((item) => (
          <View key={keyExtractor(item)}>{renderItem(item)}</View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row" },
  col: { flex: 1 },
});
