import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

interface StatCardProps {
  title: string;
  value: string | number;
  gradient: string;
  textColor?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  gradient,
  textColor = "white",
}) => {
  return (
    <Card
      className="stat-card"
      sx={{
        background: gradient,
        color: textColor,
      }}
    >
      {/* Decorative Circles */}
      <div className="circle-top" />
      <div className="circle-bottom" />

      <CardContent>
        <Typography variant="subtitle1" className="stat-title">
          {title}
        </Typography>
        <Typography variant="h4" className="stat-value">
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default StatCard;
