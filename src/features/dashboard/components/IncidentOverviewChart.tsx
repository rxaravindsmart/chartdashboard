import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Box, Typography } from "@mui/material";

const data = [
  { name: "Incidents", open: 35, closed: 20 },
  { name: "Work Order", open: 5, closed: 0 },
  { name: "Check outs", open: 10, closed: 7 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <Box
        sx={{
          background: "#000",
          color: "#fff",
          padding: "8px 12px",
          borderRadius: "8px",
          fontSize: "12px",
        }}
      >
        <Typography fontWeight={600}>{label}</Typography>
      </Box>
    );
  }
  return null;
};

const IncidentOverviewChart = () => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} barGap={4}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#666", fontSize: 12 }}
        />
        <YAxis axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" />

        <Bar
          dataKey="open"
          stackId="a"
          fill="#1a237e"
          barSize={30}
          radius={[6, 6, 0, 0]}
        />
        <Bar
          dataKey="closed"
          stackId="a"
          fill="#64b5f6"
          barSize={30}
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default IncidentOverviewChart;
