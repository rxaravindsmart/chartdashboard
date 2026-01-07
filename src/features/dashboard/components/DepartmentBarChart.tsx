import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Box, Typography } from "@mui/material";

interface DepartmentBarChartProps {
  title: string;
  data: any[];
}

const DepartmentBarChart = (props: DepartmentBarChartProps) => {
  const { title, data } = props;
  return (
    <Box className="department-bar-chart-container">
      <Box className="chart-header">
        <Typography variant="h6" className="chart-title">
          {title}
        </Typography>
        <Box className="legend-container">
          <Box className="legend-item">
            <Box className="legend-color open" />
            <Typography variant="caption">Open</Typography>
          </Box>
          <Box className="legend-item">
            <Box className="legend-color closed" />
            <Typography variant="caption">Closed</Typography>
          </Box>
        </Box>
      </Box>

      <Box className="chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 40,
              bottom: 5,
            }}
            barSize={15}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" hide />
            <YAxis
              dataKey="department"
              type="category"
              width={150}
              tick={{ fontSize: 11, fill: "#666" }}
              interval={0}
            />
            <Tooltip cursor={{ fill: "transparent" }} />
            <Bar
              dataKey="open"
              fill="#1a237e"
              stackId="a"
              radius={[0, 4, 4, 0]}
            />
            <Bar
              dataKey="closed"
              fill="#90caf9"
              stackId="a"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
};

export default DepartmentBarChart;
