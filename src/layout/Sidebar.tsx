import React, { useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Button,
  useMediaQuery,
  Collapse,
} from "@mui/material";
import type { Theme } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import BuildIcon from "@mui/icons-material/Build";
import RequestPageIcon from "@mui/icons-material/RequestPage";
import PeopleIcon from "@mui/icons-material/People";
import AssessmentIcon from "@mui/icons-material/Assessment";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMic";
import LogoutIcon from "@mui/icons-material/Logout";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";

const drawerWidth = 260;

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

interface MenuItem {
  text: string;
  icon: React.ReactNode;
  active?: boolean;
  subItems?: string[];
}

const menuItems: MenuItem[] = [
  { text: "Dashboard", icon: <DashboardIcon /> },
  {
    text: "Assets",
    icon: <InventoryIcon />,
    subItems: [
      "All Assets",
      "Departments",
      "Movements",
      "Depreciation",
      "Check In",
      "Check Out",
      "Sell Online",
    ],
  },
  { text: "Incidents", icon: <ReportProblemIcon /> },
  { text: "Services", icon: <BuildIcon /> },
  { text: "Request", icon: <RequestPageIcon /> },
  {
    text: "Users",
    icon: <PeopleIcon />,
    subItems: ["All Users", "Calendar", "User Manuals"],
  },
  {
    text: "Reports",
    icon: <AssessmentIcon />,
    active: false,
    subItems: ["All Reports", "PM Checklist"],
  },
];

const Sidebar = (props: SidebarProps) => {
  const { open, onClose } = props;
  const isMobile = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("md")
  );
  const [openSubmenu, setOpenSubmenu] = useState<string | null>("");

  const handleSubmenuToggle = (text: string) => {
    setOpenSubmenu(openSubmenu === text ? null : text);
  };

  const content = (
    <div className="sidebar-container">
      <div className="sidebar-header">
        <Typography variant="h5" className="brand-text">
          Vajra
        </Typography>
      </div>

      <List className="sidebar-menu">
        {menuItems.map((item) => (
          <React.Fragment key={item.text}>
            <ListItem disablePadding sx={{ display: "block" }}>
              <ListItemButton
                selected={openSubmenu === item.text}
                onClick={() => item.subItems && handleSubmenuToggle(item.text)}
                className={`menu-item-button ${
                  openSubmenu === item.text ? "active-parent" : ""
                }`}
              >
                <ListItemIcon className="menu-icon">{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
                {item.subItems ? (
                  openSubmenu === item.text ? (
                    <ExpandLess />
                  ) : (
                    <ExpandMore />
                  )
                ) : null}
              </ListItemButton>

              {item.subItems && (
                <Collapse
                  in={openSubmenu === item.text}
                  timeout="auto"
                  unmountOnExit
                >
                  <List component="div" disablePadding className="submenu-list">
                    {item.subItems.map((subItem) => (
                      <ListItemButton key={subItem} className="submenu-item">
                        <ListItemText primary={subItem} />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              )}
            </ListItem>
          </React.Fragment>
        ))}
      </List>

      <div className="sidebar-footer">
        <Button
          variant="outlined"
          startIcon={<HeadsetMicIcon />}
          fullWidth
          className="footer-button"
        >
          Contact us
        </Button>
        <Button
          variant="outlined"
          startIcon={<LogoutIcon />}
          fullWidth
          className="footer-button"
        >
          Log Out
        </Button>
      </div>
    </div>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
    >
      {isMobile ? (
        <Drawer
          variant="temporary"
          open={open}
          onClose={onClose}
          ModalProps={{ keepMounted: true }}
          classes={{ paper: "drawer-paper" }}
        >
          {content}
        </Drawer>
      ) : (
        <Drawer variant="permanent" classes={{ paper: "drawer-paper" }} open>
          {content}
        </Drawer>
      )}
    </Box>
  );
};

export default Sidebar;
