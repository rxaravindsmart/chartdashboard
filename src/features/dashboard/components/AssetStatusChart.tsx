import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
import { Box } from "@mui/material";

const data = [
  { name: "Working Assets", value: 150, color: "#3f51b5" },
  { name: "Not working Assets", value: 40, color: "#f50057" },
  { name: "Discarded", value: 10, color: "#4fc3f7" },
];

const AssetStatusChart = () => {
  return (
    <Box className="asset-status-chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={70}
            paddingAngle={0}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Legend
            layout="vertical"
            verticalAlign="middle"
            align="right"
            iconType="square"
            formatter={(value) => <span className="legend-text">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default AssetStatusChart;
