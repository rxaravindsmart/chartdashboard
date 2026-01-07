import React from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  Paper,
  IconButton,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import StatCard from "../../components/common/StatCard";
import AssetStatusChart from "./components/AssetStatusChart";
import IncidentOverviewChart from "./components/IncidentOverviewChart";
import DepartmentBarChart from "./components/DepartmentBarChart";
import DepartmentAssetSection from "./components/AssetList";
import LocationOnIcon from "@mui/icons-material/LocationOn";

import {
  dashboardStats,
  departmentIncidents,
  departmentWorkOrders,
  assets,
} from "../../data/mockData";

const DashboardPage: React.FC = () => {
  return (
    <Box className="dashboard-container">
      {/* Page Header */}
      <Box className="page-header">
        <Typography variant="h5" className="header-title">
          Monthly Report
        </Typography>
        <Box className="header-actions">
          <Box className="date-picker">
            <IconButton size="small">
              <ChevronLeftIcon />
            </IconButton>
            <Typography variant="body2" className="date-text">
              June 2025
            </Typography>
            <CalendarTodayIcon fontSize="small" className="calendar-icon" />
            <IconButton size="small">
              <ChevronRightIcon />
            </IconButton>
          </Box>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            className="download-button"
          >
            Download PDF
          </Button>
        </Box>
      </Box>

      {/* Top Row: Org Info, Donut, Bar */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper className="org-info-card">
            <Box className="info-row">
              <Box className="icon-box">
                <Typography variant="h5">+</Typography>
              </Box>
              <Typography variant="subtitle1">
                Sri siddhartha institute of medical science
              </Typography>
            </Box>
            <Box className="info-row">
              <Box className="icon-box no-border">
                {/* <Typography variant="h5"></Typography> */}
                <LocationOnIcon />
              </Box>
              <Typography variant="subtitle1">Vijayanagar</Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper className="chart-card">
            <Typography variant="subtitle2" className="chart-title">
              Working Assets
            </Typography>
            <AssetStatusChart />
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper className="chart-card">
            <IncidentOverviewChart />
          </Paper>
        </Grid>
      </Grid>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <StatCard
            title="Total Asset"
            value={dashboardStats.totalAssets}
            gradient="linear-gradient(135deg, #ff4081 0%, #ff80ab 100%)"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper className="summary-card">
            <Typography variant="subtitle1" className="card-title">
              Check outs
            </Typography>
            <Box className="stat-row">
              <Typography variant="body2">Checked In</Typography>
              <Typography variant="body2" className="stat-value">
                {dashboardStats.checkouts.in}
              </Typography>
            </Box>
            <Box className="stat-row">
              <Typography variant="body2">Checked Out</Typography>
              <Typography variant="body2" className="stat-value">
                {dashboardStats.checkouts.out}
              </Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper className="summary-card">
            <Typography variant="subtitle1" className="card-title">
              Incidents
            </Typography>
            <Box className="stat-row">
              <Typography variant="body2">Incidents</Typography>
              <Typography variant="body2" className="stat-value">
                {dashboardStats.incidents.reported} Reported
              </Typography>
            </Box>
            <Box className="stat-row">
              <Typography variant="body2">Total Downtime</Typography>
              <Typography variant="body2" className="stat-value">
                {dashboardStats.incidents.totalDowntime}
              </Typography>
            </Box>
            <Box className="stat-row">
              <Typography variant="body2">Closed</Typography>
              <Typography variant="body2" className="stat-value">
                {dashboardStats.incidents.closed}
              </Typography>
            </Box>
            <Box className="stat-row">
              <Typography variant="body2">Open</Typography>
              <Typography variant="body2" className="stat-value">
                {dashboardStats.incidents.open}
              </Typography>
            </Box>
            <Box className="stat-row">
              <Typography variant="body2">Budget spent</Typography>
              <Typography variant="body2" className="stat-value success">
                ₹ {dashboardStats.incidents.budgetSpent.toLocaleString()}
              </Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper className="summary-card">
            <Typography variant="subtitle1" className="card-title">
              Work Order
            </Typography>
            <Box className="stat-row">
              <Typography variant="body2">Work order</Typography>
              <Typography variant="body2" className="stat-value">
                {dashboardStats.workOrders.requested} requested
              </Typography>
            </Box>
            <Box className="stat-row">
              <Typography variant="body2">Closed</Typography>
              <Typography variant="body2" className="stat-value">
                {dashboardStats.workOrders.closed}
              </Typography>
            </Box>
            <Box className="stat-row">
              <Typography variant="body2">Open</Typography>
              <Typography variant="body2" className="stat-value">
                {dashboardStats.workOrders.open}
              </Typography>
            </Box>
            <Box className="stat-row">
              <Typography variant="body2">Budget spent</Typography>
              <Typography variant="body2" className="stat-value success">
                ₹ {dashboardStats.workOrders.budgetSpent.toLocaleString()}
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <DepartmentBarChart
        title="Incident Reported - 12"
        data={departmentIncidents}
      />
      <DepartmentBarChart
        title="Work Order Reported - 12"
        data={departmentWorkOrders}
      />

      <DepartmentAssetSection
        department="Anesthesiology"
        assets={assets.filter((a) => a.department === "Anesthesiology")}
        stats={{ reported: 5, open: 20, downtime: "7 min 22 sec" }}
      />

      <DepartmentAssetSection
        department="Radiology"
        assets={assets.filter((a) => a.department === "Radiology")}
      />

      <DepartmentAssetSection
        department="Dermatology"
        assets={assets.filter((a) => a.department === "Dermatology")}
        stats={{ reported: 5, open: 20, downtime: "7 min 22 sec" }}
      />

      <DepartmentAssetSection
        department="Gynacology"
        assets={assets.filter((a) => a.department === "Gynacology")}
      />
    </Box>
  );
};

export default DashboardPage;
