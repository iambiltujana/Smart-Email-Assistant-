import {
  AppBar, Toolbar, Typography, Button, IconButton, Box
} from "@mui/material";

import logo from "../assets/logo_image.png";
import HomeIcon from "@mui/icons-material/Home";
import ReplyIcon from "@mui/icons-material/Reply";
import EmailIcon from "@mui/icons-material/Email";
import HistoryIcon from "@mui/icons-material/History";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

import { useNavigate, useLocation } from "react-router-dom";

function Navbar({ mode, toggleTheme }) {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { text: "Home", icon: <HomeIcon />, path: "/" },
    { text: "Reply Generator", icon: <ReplyIcon />, path: "/reply" },
    { text: "Email Generator", icon: <EmailIcon />, path: "/generator" },
    { text: "History", icon: <HistoryIcon />, path: "/history" },
  ];

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={2}
      sx={{ borderRadius: 3, mt: 2, mb: 2, mx: "auto", width: "95%" }}
    >
      <Toolbar>
        <Box
          sx={{ display: "flex", alignItems: "center", flexGrow: 1, cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          <Box
            component="img"
            src={logo}
            alt="AI Email Assistant logo"
            sx={{ height: 32, width: 32, mr: 1, objectFit: "contain" }}
          />
          <Typography variant="h5" fontWeight="bold">
            AI Email Assistant
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
          {navItems.map((item) => (
            <Button
              key={item.text}
              startIcon={item.icon}
              onClick={() => navigate(item.path)}
              variant={location.pathname === item.path ? "contained" : "text"}
            >
              {item.text}
            </Button>
          ))}
        </Box>

        <IconButton sx={{ ml: 2 }} onClick={toggleTheme}>
          {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
        </IconButton>

        <IconButton sx={{ ml: 1 }}>
          <AccountCircleIcon fontSize="large" />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;