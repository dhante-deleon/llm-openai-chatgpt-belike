"use client";

import { useState, useRef } from "react";
import {
  Box,
  TextField,
  IconButton,
  Stack,
  Tooltip,
  CircularProgress,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import AttachFileIcon from "@mui/icons-material/AttachFile";

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export default function MessageInput({
  onSendMessage,
  isLoading,
}: MessageInputProps) {
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (message.trim() && !isLoading) {
      onSendMessage(message);
      setMessage("");
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Box
      sx={{
        p: 2,
        backgroundColor: "#ffffff",
        borderTop: "1px solid #e5e5e5",
        borderRadius: "12px 12px 0 0",
      }}
    >
      <Stack spacing={1}>
        <Stack
          direction="row"
          spacing={1}
          alignItems="flex-end"
          sx={{
            backgroundColor: "#f7f7f7",
            borderRadius: 2,
            p: 1,
            border: "1px solid #e5e5e5",
            transition: "all 0.2s ease",
            "&:focus-within": {
              border: "1px solid #10a37f",
              backgroundColor: "#ffffff",
            },
          }}
        >
          <Tooltip title="Attach file">
            <span>
              <IconButton
                size="small"
                disabled={isLoading}
                sx={{
                  color: "#565656",
                  "&:hover": {
                    backgroundColor: "rgba(16, 163, 127, 0.1)",
                  },
                }}
              >
                <AttachFileIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>

          <TextField
            inputRef={inputRef}
            fullWidth
            multiline
            maxRows={4}
            minRows={1}
            placeholder="Type your message here... (Shift + Enter for new line)"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
            variant="standard"
            slotProps={{
              input: {
                disableUnderline: true,
              },
            }}
            sx={{
              "& .MuiInputBase-input": {
                fontSize: "0.95rem",
                color: "#1a1a1a",
                padding: "8px 12px",
              },
              "& .MuiInputBase-input::placeholder": {
                color: "#a0a0a0",
                opacity: 1,
              },
            }}
          />

          <Tooltip title={isLoading ? "Waiting for response..." : "Send message"}>
            <span>
              <IconButton
                onClick={handleSend}
                disabled={!message.trim() || isLoading}
                size="small"
                sx={{
                  color: "#10a37f",
                  "&:hover": {
                    backgroundColor: "rgba(16, 163, 127, 0.1)",
                  },
                  "&:disabled": {
                    color: "#d1d5db",
                  },
                }}
              >
                {isLoading ? (
                  <CircularProgress size={20} />
                ) : (
                  <SendIcon fontSize="small" />
                )}
              </IconButton>
            </span>
          </Tooltip>
        </Stack>

        <Box sx={{ fontSize: "0.75rem", color: "#a0a0a0", textAlign: "center" }}>
          Messages are not stored. Refresh to clear conversation.
        </Box>
      </Stack>
    </Box>
  );
}
