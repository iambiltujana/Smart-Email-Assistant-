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

import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ClearIcon from "@mui/icons-material/Clear";
import ScheduleIcon from "@mui/icons-material/Schedule";

import { useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";

function ReplyGenerator({ mode, toggleTheme }) {

  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("");
  const [generatedReply, setGeneratedReply] = useState("");

  const [loading, setLoading] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const [recipientEmail, setRecipientEmail] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [scheduling, setScheduling] = useState(false);
  const [scheduleMsg, setScheduleMsg] = useState("");

  const handleSubmit = async () => {

    setLoading(true);

    try {

      const response = await axios.post(
        "http://localhost:8080/api/email/generate",
        {
          emailContent,
          tone
        }
      );

      const reply =
        typeof response.data === "string"
          ? response.data
          : JSON.stringify(response.data);

      setGeneratedReply(reply);

    } catch (error) {

      alert("Failed to generate reply.");

    } finally {

      setLoading(false);

    }

  };

  const handleCopy = () => {

    navigator.clipboard.writeText(generatedReply);

    setOpenSnackbar(true);

  };

  const handleClear = () => {

    setEmailContent("");
    setTone("");
    setGeneratedReply("");

  };

  const handleSchedule = async () => {
    if (!recipientEmail || !scheduledTime || !generatedReply) {
      setScheduleMsg("Please fill in recipient email and schedule time.");
      setOpenSnackbar(true);
      return;
    }
    setScheduling(true);
    try {
      await axios.post("http://localhost:8080/api/email/schedule", {
        recipientEmail,
        subject: "Re: Your Email",
        content: generatedReply,
        scheduledTime,
      });
      setScheduleMsg("Reply scheduled successfully!");
      setOpenSnackbar(true);
      setRecipientEmail("");
      setScheduledTime("");
    } catch (error) {
      setScheduleMsg("Failed to schedule reply.");
      setOpenSnackbar(true);
    } finally {
      setScheduling(false);
    }
  };

  return (

    <>
      <Navbar
        mode={mode}
        toggleTheme={toggleTheme}
      />

      <Container
        maxWidth="md"
        sx={{ py: 5 }}
      >

        <Typography
          variant="h3"
          fontWeight="bold"
          gutterBottom
        >
          Email Reply Generator
        </Typography>

        <Typography
          color="text.secondary"
          mb={4}
        >
          Paste the received email and generate a professional AI reply.
        </Typography>

        <Card
          sx={{
            borderRadius: 4,
            boxShadow: 5,
            mb: 4
          }}
        >
          <CardContent>

            <TextField
              fullWidth
              multiline
              rows={8}
              label="Original Email"
              value={emailContent}
              onChange={(e) =>
                setEmailContent(e.target.value)
              }
            />

            <Typography
              align="right"
              variant="body2"
              color="text.secondary"
              mt={1}
            >
              {emailContent.length} characters
            </Typography>

            <FormControl
              fullWidth
              sx={{ mt: 3 }}
            >
              <InputLabel>Tone</InputLabel>

              <Select
                value={tone}
                label="Tone"
                onChange={(e) =>
                  setTone(e.target.value)
                }
              >
                <MenuItem value="">
                  Default
                </MenuItem>

                <MenuItem value="professional">
                  Professional
                </MenuItem>

                <MenuItem value="friendly">
                  Friendly
                </MenuItem>

                <MenuItem value="formal">
                  Formal
                </MenuItem>

                <MenuItem value="casual">
                  Casual
                </MenuItem>

                <MenuItem value="concise">
                  Concise
                </MenuItem>

              </Select>

            </FormControl>

            <Stack
              direction="row"
              spacing={2}
              mt={4}
            >

              <Button
                variant="contained"
                startIcon={<AutoAwesomeIcon />}
                onClick={handleSubmit}
                disabled={
                  !emailContent || loading
                }
              >
                {loading
                  ? <CircularProgress size={22} />
                  : "Generate Reply"}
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

        <Card
          sx={{
            borderRadius: 4,
            boxShadow: 5
          }}
        >
          <CardContent>

            <Typography
              variant="h6"
              gutterBottom
            >
              Generated Reply
            </Typography>

            <TextField
              fullWidth
              multiline
              rows={8}
              value={generatedReply}
              inputProps={{
                readOnly: true
              }}
            />

            <Button
              variant="outlined"
              startIcon={<ContentCopyIcon />}
              sx={{ mt: 3 }}
              disabled={!generatedReply}
              onClick={handleCopy}
            >
              Copy to Clipboard
            </Button>

          </CardContent>

        </Card>

        <Card sx={{ borderRadius: 4, boxShadow: 5, mt: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Schedule Reply
            </Typography>
            <Typography color="text.secondary" mb={3}>
              Send this generated reply automatically at a scheduled time via Gmail.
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
              disabled={!generatedReply || scheduling}
            >
              {scheduling ? <CircularProgress size={22} /> : "Schedule Reply"}
            </Button>
          </CardContent>
        </Card>

        <Snackbar
          open={openSnackbar}
          autoHideDuration={2000}
          onClose={() =>
            setOpenSnackbar(false)
          }
          message={scheduleMsg || "Copied to clipboard!"}
        />

      </Container>

    </>

  );

}

export default ReplyGenerator;