"use client";

import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Tooltip,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import { useState } from "react";

interface ChatHeaderProps {
  onNewChat: () => void;
  onClearChat: () => void;
  messageCount: number;
}

export default function ChatHeader({
  onNewChat,
  onClearChat,
  messageCount,
}: ChatHeaderProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleClear = () => {
    onClearChat();
    handleClose();
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "linear-gradient(135deg, #ffffff 0%, #f9f9f9 100%)",
        borderBottom: "1px solid #e5e5e5",
        color: "#1a1a1a",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{ flex: 1 }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 40,
              height: 40,
              borderRadius: 2,
              background: "linear-gradient(135deg, #10a37f 0%, #19d896 100%)",
            }}
          >
            <SmartToyIcon sx={{ color: "#ffffff", fontSize: 24 }} />
          </Box>
          <Stack spacing={0}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                fontSize: "1.25rem",
                color: "#1a1a1a",
              }}
            >
              LLM Chat
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: "#a0a0a0",
                fontSize: "0.7rem",
                fontWeight: 500,
              }}
            >
              AI-Powered Conversations
            </Typography>
          </Stack>
        </Stack>

        <Stack direction="row" spacing={0.5}>
          <Tooltip title="New chat">
            <IconButton
              onClick={onNewChat}
              size="small"
              sx={{
                color: "#565656",
                "&:hover": {
                  backgroundColor: "rgba(16, 163, 127, 0.1)",
                  color: "#10a37f",
                },
              }}
            >
              <AddIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="More options">
            <IconButton
              onClick={handleClick}
              size="small"
              sx={{
                color: "#565656",
                "&:hover": {
                  backgroundColor: "rgba(16, 163, 127, 0.1)",
                  color: "#10a37f",
                },
              }}
            >
              <MoreVertIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          >
            <MenuItem onClick={handleClear} disabled={messageCount === 0}>
              <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
              Clear Chat ({messageCount})
            </MenuItem>
          </Menu>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
