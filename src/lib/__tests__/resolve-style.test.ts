import { describe, it, expect } from "vitest";
import { deduceLegendEntry, legendEntryToSyntheticFeature, resolveFeatureStyle } from "../resolve-style";
import type { LegendEntry, PolygonFeature } from "../types";

const POLYGON: PolygonFeature = {
  id: "f1",
  type: "polygon",
  label: "Empire",
  description: "",
  color: "#3b82f6",
  strokeColor: "#112233",
  opacity: 1,
  order: 0,
  smoothing: 0,
  strokeWidth: 3,
  lineStyle: "solid",
  lineDecoration: "none",
  decorationSpacing: 50,
  fillPattern: "none",
  geometry: { type: "Polygon", coordinates: [[[0, 0], [1, 0], [1, 1], [0, 0]]] },
};

const ENTRY = { ...deduceLegendEntry(POLYGON, "Empire"), id: "e1", order: 0 } as LegendEntry;

describe("polygon border color", () => {
  it("carries over to a legend entry deduced from the polygon", () => {
    expect(legendEntryToSyntheticFeature(ENTRY)).toMatchObject({ color: "#3b82f6", strokeColor: "#112233" });
  });

  it("comes from the legend entry when the polygon is linked to one", () => {
    const linked = { ...POLYGON, strokeColor: "#ff0000", legendEntryId: "e1" };
    expect(resolveFeatureStyle(linked, [ENTRY])).toMatchObject({ strokeColor: "#112233" });
    const followsFill = { ...ENTRY, strokeColor: undefined } as LegendEntry;
    expect(resolveFeatureStyle(linked, [followsFill])).toMatchObject({ strokeColor: undefined });
  });

  it("is dropped when the polygon takes a choropleth category color", () => {
    const categorized = { ...POLYGON, choroplethCategoryId: "c1" };
    const choropleth = { categories: [{ id: "c1", color: "#00ff00", label: "A", order: 0 }], opacity: 0.7 };
    expect(resolveFeatureStyle(categorized, [], choropleth)).toMatchObject({ color: "#00ff00", strokeColor: undefined });
  });
});
