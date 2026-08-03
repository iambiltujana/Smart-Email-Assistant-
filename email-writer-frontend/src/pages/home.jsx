import { useEffect, useState } from "react";
import axios from "axios";
import {
  Box, Button, Card, CardContent, Container, Typography, Chip, IconButton
} from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import ReplyIcon from "@mui/icons-material/Reply";
import HistoryIcon from "@mui/icons-material/History";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DeleteIcon from "@mui/icons-material/Delete";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const typeStyles = {
  "Email Generator": { color: "#2563eb", icon: <EmailIcon /> },
  "Reply Generator": { color: "#16a34a", icon: <ReplyIcon /> },
};

function Home({ mode, toggleTheme }) {
  const navigate = useNavigate();
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/email/history")
      .then((res) => setRecent(res.data.slice(0, 3)))
      .catch((err) => console.error("Failed to load history", err));
  }, []);

  const handleCopy = (content) => {
    navigator.clipboard.writeText(content);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/email/history/${id}`);
      setRecent((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      alert("Failed to delete entry.");
    }
  };

  const features = [
    {
      title: "Email Generator",
      description: "Create professional emails from a purpose, tone and word limit.",
      icon: <EmailIcon sx={{ fontSize: 26, color: "#fff" }} />,
      chipBg: "#2563eb",
      path: "/generator",
    },
    {
      title: "Reply Generator",
      description: "Generate intelligent replies to emails with customizable tone.",
      icon: <ReplyIcon sx={{ fontSize: 26, color: "#fff" }} />,
      chipBg: "#16a34a",
      path: "/reply",
    },
    {
      title: "History",
      description: "View all your previously generated emails and replies.",
      icon: <HistoryIcon sx={{ fontSize: 26, color: "#fff" }} />,
      chipBg: "#7c3aed",
      path: "/history",
    },
  ];

  return (
    <>
      <Navbar mode={mode} toggleTheme={toggleTheme} />

      <Container maxWidth="lg" sx={{ pt: 4, pb: 4 }}>

        {/* Hero */}
        <Box textAlign="center" sx={{ mb: "56px" }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            AI Email Assistant
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Generate professional emails and smart AI replies in seconds.
          </Typography>
        </Box>

        {/* Feature Cards - explicit flexbox + gap instead of Stack's spacing prop,
            plus a hard bottom margin so this row can never collide with the
            history card below it, no matter what the theme's spacing() returns. */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: "24px",
            marginBottom: "40px",
            width: "100%",
          }}
        >
          {features.map((feature) => (
            <Card
              key={feature.title}
              sx={{
                flex: "1 1 0",
                minWidth: 0,
                position: "relative",
                zIndex: 1,
                borderRadius: 3,
                boxShadow: 3,
                transition: "transform 0.25s, box-shadow 0.25s",
                "&:hover": { transform: "translateY(-4px)", boxShadow: 6, zIndex: 2 },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box sx={{
                  width: 44, height: 44, borderRadius: 2, bgcolor: feature.chipBg,
                  display: "flex", alignItems: "center", justifyContent: "center", mb: 2,
                }}>
                  {feature.icon}
                </Box>

                <Typography variant="subtitle1" fontWeight="bold">{feature.title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ my: 2 }}>
                  {feature.description}
                </Typography>

                <Button
                  variant="contained"
                  size="small"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ bgcolor: feature.chipBg, "&:hover": { bgcolor: feature.chipBg } }}
                  onClick={() => navigate(feature.path)}
                >
                  Open
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Recent Email History panel */}
        <Card sx={{ borderRadius: 3, boxShadow: 3, p: 3, position: "relative", zIndex: 0, mt: 0 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} px={1}>
            <Typography variant="h6" fontWeight="bold">Recent Email History</Typography>
            <Button size="small" endIcon={<ArrowForwardIcon />} onClick={() => navigate("/history")}>
              View all history
            </Button>
          </Box>

          {recent.length === 0 && (
            <Typography color="text.secondary" px={1}>No history yet.</Typography>
          )}

          {recent.map((item) => {
            const style = typeStyles[item.type] || typeStyles["Email Generator"];
            return (
              <Card key={item.id} variant="outlined" sx={{ mb: 2, borderRadius: 2 }}>
                <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: "16px !important" }}>
                  <Box display="flex" alignItems="center" gap={2}>
                    <Box sx={{
                      bgcolor: style.color, borderRadius: 2, width: 36, height: 36,
                      display: "flex", alignItems: "center", justifyContent: "center", color: "#fff",
                    }}>
                      {style.icon}
                    </Box>
                    <Box>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="body2" fontWeight="bold">{item.title}</Typography>
                        <Chip label={item.type} size="small"
                          sx={{ bgcolor: `${style.color}20`, color: style.color, fontWeight: 600, height: 20 }} />
                      </Box>
                      <Typography variant="caption" color="text.secondary">{item.subtitle}</Typography>
                    </Box>
                  </Box>

                  <Box display="flex" alignItems="center" gap={0.5}>
                    <Typography variant="caption" color="text.secondary" sx={{ mr: 1 }}>
                      {new Date(item.createdAt).toLocaleString()}
                    </Typography>
                    <IconButton size="small" onClick={() => handleCopy(item.content)}>
                      <ContentCopyIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(item.id)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            );
          })}
        </Card>

      </Container>
    </>
  );
}

export default Home;
