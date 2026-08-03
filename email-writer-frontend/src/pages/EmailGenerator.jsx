import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  TextField,
  Typography,
  Stack
} from "@mui/material";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import ClearIcon from "@mui/icons-material/Clear";
import ScheduleIcon from "@mui/icons-material/Schedule";
import axios from "axios";

import { useState } from "react";
import Navbar from "../components/Navbar";

function EmailGenerator({ mode, toggleTheme }) {

  const [purpose, setPurpose] = useState("");
  const [wordLimit, setWordLimit] = useState("");
  const [tone, setTone] = useState("");
  const [generatedEmail, setGeneratedEmail] = useState("");

  const [loading, setLoading] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const [recipientEmail, setRecipientEmail] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [scheduling, setScheduling] = useState(false);
  const [scheduleMsg, setScheduleMsg] = useState("");

  const handleGenerate = async () => {
   setLoading(true);
    try {
      const response = await axios.post("http://localhost:8080/api/email/generate-email", {
        purpose,
        wordLimit,
        tone,
      });
      setGeneratedEmail(response.data);
    } catch (error) {
      alert("Failed to generate email.");
    } finally {
      setLoading(false);
    }
  };

  const handleSchedule = async () => {
    if (!recipientEmail || !scheduledTime || !generatedEmail) {
      setScheduleMsg("Please fill in recipient email and schedule time.");
      setOpenSnackbar(true);
      return;
    }
    setScheduling(true);
    try {
      await axios.post("http://localhost:8080/api/email/schedule", {
        recipientEmail,
        subject: purpose || "Generated Email",
        content: generatedEmail,
        scheduledTime,
      });
      setScheduleMsg("Email scheduled successfully!");
      setOpenSnackbar(true);
      setRecipientEmail("");
      setScheduledTime("");
    } catch (error) {
      setScheduleMsg("Failed to schedule email.");
      setOpenSnackbar(true);
    } finally {
      setScheduling(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedEmail);
    setOpenSnackbar(true);
  };

  const handleClear = () => {
    setPurpose("");
    setWordLimit("");
    setTone("");
    setGeneratedEmail("");
  };

  return (
    <>
      <Navbar
        mode={mode}
        toggleTheme={toggleTheme}
      />

      <Container maxWidth="md" sx={{ py: 5 }}>

        <Typography
          variant="h3"
          fontWeight="bold"
          gutterBottom
        >
          Email Generator
        </Typography>

        <Typography
          color="text.secondary"
          mb={4}
        >
          Create professional emails in seconds using AI.
        </Typography>

        <Card sx={{ borderRadius: 4, boxShadow: 5, mb: 4 }}>
          <CardContent>

            <TextField
              fullWidth
              label="Purpose"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              sx={{ mb: 3 }}
            />

            <TextField
              fullWidth
              type="number"
              label="Word Limit"
              value={wordLimit}
              onChange={(e) => setWordLimit(e.target.value)}
              sx={{ mb: 3 }}
            />

            <FormControl fullWidth sx={{ mb: 3 }}>
              <InputLabel>Tone</InputLabel>

              <Select
                value={tone}
                label="Tone"
                onChange={(e) => setTone(e.target.value)}
              >
                <MenuItem value="">Default</MenuItem>
                <MenuItem value="professional">Professional</MenuItem>
                <MenuItem value="friendly">Friendly</MenuItem>
                <MenuItem value="formal">Formal</MenuItem>
                <MenuItem value="casual">Casual</MenuItem>
                <MenuItem value="concise">Concise</MenuItem>
              </Select>
            </FormControl>

            <Stack direction="row" spacing={2}>

              <Button
                variant="contained"
                startIcon={<AutoAwesomeIcon />}
                onClick={handleGenerate}
                disabled={!purpose || loading}
              >
                {loading
                  ? <CircularProgress size={22} />
                  : "Generate Email"}
              </Button>

              <Button
                variant="outlined"
                color="error"
                startIcon={<ClearIcon />}
                onClick={handleClear}
              >
                Clear
              </Button>

            </Stack>

          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 4, boxShadow: 5 }}>
          <CardContent>

            <Typography variant="h6" gutterBottom>
              Generated Email
            </Typography>

            <TextField
              fullWidth
              multiline
              rows={10}
              value={generatedEmail}
              inputProps={{ readOnly: true }}
            />

            <Button
              sx={{ mt: 3 }}
              variant="outlined"
              startIcon={<ContentCopyIcon />}
              onClick={handleCopy}
              disabled={!generatedEmail}
            >
              Copy to Clipboard
            </Button>

          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 4, boxShadow: 5, mt: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Schedule Email
            </Typography>
            <Typography color="text.secondary" mb={3}>
              Send this generated email automatically at a scheduled time via Gmail.
            </Typography>

            <TextField
              fullWidth
              label="Recipient Email"
              type="email"
              value={recipientEmail}
              onChange={(e) => setRecipientEmail(e.target.value)}
              sx={{ mb: 3 }}
            />

            <Typography variant="body2" color="text.secondary" mb={1}>
                Schedule Date & Time
            </Typography>
            <TextField
              fullWidth
              type="datetime-local"
              value={scheduledTime}
              onChange={(e) => setScheduledTime(e.target.value)}
              sx={{ mb: 3 }}
            />

            <Button
              variant="contained"
              color="secondary"
              startIcon={<ScheduleIcon />}
              onClick={handleSchedule}
              disabled={!generatedEmail || scheduling}
            >
              {scheduling ? <CircularProgress size={22} /> : "Schedule Email"}
            </Button>
          </CardContent>
        </Card>

        <Snackbar
        open={openSnackbar}
        autoHideDuration={2000}
        onClose={() => setOpenSnackbar(false)}
        message={scheduleMsg || "Copied to clipboard!"}
        />

      </Container>

      
    </>
  );
}

export default EmailGenerator;