import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Avatar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import GridViewIcon from "@mui/icons-material/GridView";
import NotificationsIcon from "@mui/icons-material/Notifications";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = (props: HeaderProps) => {
  const { onMenuClick } = props;
  const DRAWER_WIDTH = 260;

  return (
    <AppBar
      position="fixed"
      className="header-appbar"
      sx={{
        width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
        ml: { md: `${DRAWER_WIDTH}px` },
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={onMenuClick}
          sx={{ mr: 2, display: { md: "none" } }}
        >
          <MenuIcon />
        </IconButton>

        <IconButton size="small" sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography
          variant="h6"
          noWrap
          component="div"
          className="header-title"
        >
          Reports
        </Typography>
        <Typography
          variant="h6"
          noWrap
          component="div"
          className="header-subtitle"
        >
          / Bio Medical
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box className="header-chip">
            <Typography variant="body2" fontWeight="bold">
              Non Bio Medical
            </Typography>
          </Box>

          <Box className="header-chip">
            <Typography variant="body2">Vijayanagar</Typography>
            <KeyboardArrowDownIcon fontSize="small" />
          </Box>

          <IconButton>
            <GridViewIcon />
          </IconButton>
          <IconButton>
            <NotificationsIcon />
          </IconButton>
          <Avatar className="header-avatar">A</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
