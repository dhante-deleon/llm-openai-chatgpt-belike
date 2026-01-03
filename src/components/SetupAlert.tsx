"use client";

import { Box, Stack, Alert, AlertTitle, Button } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import LockIcon from "@mui/icons-material/Lock";

interface SetupAlertProps {
  isVisible: boolean;
  onDismiss: () => void;
}

export default function SetupAlert({ isVisible, onDismiss }: SetupAlertProps) {
  if (!isVisible) return null;

  return (
    <Box sx={{ p: 2, backgroundColor: "#f0f7f4" }}>
      <Alert
        severity="info"
        icon={<InfoIcon />}
        action={
          <Button color="inherit" size="small" onClick={onDismiss}>
            Got it
          </Button>
        }
        sx={{
          backgroundColor: "rgba(16, 163, 127, 0.1)",
          border: "1px solid rgba(16, 163, 127, 0.3)",
          borderRadius: 2,
        }}
      >
        <AlertTitle sx={{ fontWeight: 600 }}>
          To use this app, configure your API key
        </AlertTitle>
        <Stack spacing={1} sx={{ mt: 1 }}>
          <Box sx={{ fontSize: "0.9rem", color: "#565656" }}>
            1. Go to your LLM provider (OpenAI, Claude, etc.)
          </Box>
          <Box sx={{ fontSize: "0.9rem", color: "#565656" }}>
            2. Create an API key
          </Box>
          <Box sx={{ fontSize: "0.9rem", color: "#565656" }}>
            3. Configure the backend API route in this application
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, fontSize: "0.85rem", color: "#a0a0a0", mt: 1 }}>
            <LockIcon fontSize="small" />
            Your API keys are never stored or transmitted to third parties
          </Box>
        </Stack>
      </Alert>
    </Box>
  );
}
