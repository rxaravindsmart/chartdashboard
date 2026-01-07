import React from "react";
import { Box, Typography, Grid, Paper } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import type { Asset } from "../../../types";

interface AssetCardProps {
  asset: Asset;
}

const AssetCard = (props: AssetCardProps) => {
  const { asset } = props;
  return (
    <Paper elevation={0} className="asset-card">
      <Box className="arrow-icon-container">
        <Box className="icon-box">
          <ArrowForwardIcon fontSize="small" className="arrow-icon" />
        </Box>
      </Box>

      <Box className="asset-details">
        <Typography variant="caption" className="label">
          Asset name :
        </Typography>
        <Typography variant="caption">{asset.name}</Typography>

        <Typography variant="caption" className="label">
          Asset code :
        </Typography>
        <Typography variant="caption">{asset.code}</Typography>

        <Typography variant="caption" className="label">
          Start Date :
        </Typography>
        <Typography variant="caption">{asset.startDate}</Typography>

        <Typography variant="caption" className="label">
          Clear Date :
        </Typography>
        <Typography variant="caption">{asset.clearDate}</Typography>
      </Box>
    </Paper>
  );
};

interface DepartmentAssetSectionProps {
  department: string;
  assets: Asset[];
  stats?: {
    reported: number;
    open: number;
    downtime: string;
  };
}

const DepartmentAssetSection: React.FC<DepartmentAssetSectionProps> = ({
  department,
  assets,
  stats,
}) => {
  return (
    <Box className="department-asset-section">
      <Box className="section-header">
        <Box className="header-left">
          <Typography variant="subtitle2" className="subtitle">
            Incident Reported per department
          </Typography>
          <Typography variant="h6" className="title">
            Department : {department}
          </Typography>
        </Box>

        {stats && (
          <Box className="header-right">
            <Typography variant="caption" className="stat-text">
              Incidents Reported : {stats.reported}
            </Typography>
            <Typography variant="caption" className="stat-text">
              Incidents Open : {stats.open}
            </Typography>
            <Typography variant="caption" className="stat-text">
              Total Downtime : {stats.downtime}
            </Typography>
          </Box>
        )}
      </Box>

      <Grid container spacing={2}>
        {assets.map((asset) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={asset.id}>
            <AssetCard asset={asset} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default DepartmentAssetSection;
