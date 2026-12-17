import { Pie, Line, Column, Area } from "@ant-design/charts";
import { CATEGORIES } from "../data/mock.js";
import { short, inr } from "../utils/format.js";
const axisY = { labelFormatter: short, grid: true };
export const SpendDonut = ({ data, height = 260 }) => (
  <Pie
    height={height}
    data={data}
    angleField="value"
    colorField="type"
    innerRadius={0.62}
    animate
    scale={{
      color: {
        domain: data.map((d) => d.type),
        range: data.map((d) => CATEGORIES[d.type]),
      },
    }}
    legend={{
      color: { position: "bottom", layout: { justifyContent: "center" } },
    }}
    label={false}
    tooltip={{ items: [{ channel: "y", valueFormatter: inr }] }}
  />
);
export const TrendLine = ({ data, height = 240 }) => (
  <Line
    height={height}
    data={data}
    xField="month"
    yField="value"
    shapeField="smooth"
    style={{ lineWidth: 3, stroke: "#d9573f" }}
    point={{ shapeField: "circle", sizeField: 4, style: { fill: "#d9573f" } }}
    axis={{ y: axisY }}
    tooltip={{ items: [{ channel: "y", valueFormatter: inr }] }}
  />
);
export const IncomeExpenseColumn = ({ data, height = 280 }) => (
  <Column
    height={height}
    data={data}
    xField="month"
    yField="value"
    colorField="type"
    group
    scale={{ color: { range: ["#2f6f5a", "#d9573f"] } }}
    axis={{ y: axisY }}
    tooltip={{ items: [{ channel: "y", valueFormatter: inr }] }}
  />
);
export const SavingsArea = ({ data, height = 280 }) => (
  <Area
    height={height}
    data={data}
    xField="month"
    yField="value"
    shapeField="smooth"
    style={{
      fill: "linear-gradient(-90deg,white 0%,#2f6f5a 100%)",
      fillOpacity: 0.5,
    }}
    line={{ style: { stroke: "#2f6f5a", lineWidth: 3 } }}
    axis={{ y: axisY }}
    tooltip={{ items: [{ channel: "y", valueFormatter: inr }] }}
  />
);
