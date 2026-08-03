import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import {
  Container, Typography, Card, CardContent, Box,
  IconButton, Chip, CircularProgress, Snackbar
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import ReplyIcon from "@mui/icons-material/Reply";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DeleteIcon from "@mui/icons-material/Delete";

const typeStyles = {
  "Email Generator": { color: "#2563eb", icon: <EmailIcon /> },
  "Reply Generator": { color: "#16a34a", icon: <ReplyIcon /> },
};

function History({ mode, toggleTheme }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [snackOpen, setSnackOpen] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/email/history");
      setItems(res.data);
    } catch (err) {
      console.error("Failed to load history", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/email/history/${id}`);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      alert("Failed to delete entry.");
    }
  };

  const handleCopy = (content) => {
    navigator.clipboard.writeText(content);
    setSnackOpen(true);
  };

  return (
    <>
      <Navbar mode={mode} toggleTheme={toggleTheme} />

      <Container maxWidth="md" sx={{ py: 5 }}>
        <Typography variant="h4" fontWeight="bold" mb={4}>
          Recent Email History
        </Typography>

        {loading && <CircularProgress />}

        {!loading && items.length === 0 && (
          <Typography color="text.secondary">No history yet.</Typography>
        )}

        {items.map((item) => {
          const style = typeStyles[item.type] || typeStyles["Email Generator"];
          return (
            <Card key={item.id} sx={{ mb: 2, borderRadius: 3 }}>
              <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Box display="flex" alignItems="center" gap={2}>
                  <Box sx={{
                    bgcolor: style.color, borderRadius: 2, width: 40, height: 40,
                    display: "flex", alignItems: "center", justifyContent: "center", color: "#fff",
                  }}>
                    {style.icon}
                  </Box>
                  <Box>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography fontWeight="bold">{item.title}</Typography>
                      <Chip label={item.type} size="small"
                        sx={{ bgcolor: `${style.color}20`, color: style.color, fontWeight: 600 }} />
                    </Box>
                    <Typography variant="body2" color="text.secondary">{item.subtitle}</Typography>
                  </Box>
                </Box>

                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="body2" color="text.secondary">
                    {new Date(item.createdAt).toLocaleString()}
                  </Typography>
                  <IconButton onClick={() => handleCopy(item.content)}>
                    <ContentCopyIcon fontSize="small" />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(item.id)}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          );
        })}

        <Snackbar
          open={snackOpen}
          autoHideDuration={2000}
          onClose={() => setSnackOpen(false)}
          message="Copied to clipboard!"
        />
      </Container>
    </>
  );
}

export default History;