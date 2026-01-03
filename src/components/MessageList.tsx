"use client";

import { Box, Paper, Stack, Avatar, Typography } from "@mui/material";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";
import { useEffect, useRef } from "react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
}

export default function MessageList({ messages, isLoading }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  if (messages.length === 0) {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          backgroundColor: "#ffffff",
          flexDirection: "column",
          gap: 2,
          p: 3,
        }}
      >
        <SmartToyIcon
          sx={{
            fontSize: "4rem",
            color: "#10a37f",
            opacity: 0.6,
          }}
        />
        <Stack spacing={1} textAlign="center">
          <Typography variant="h4" sx={{ color: "#1a1a1a", fontWeight: 600 }}>
            Welcome to LLM Chat
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#565656",
              maxWidth: "400px",
            }}
          >
            Start a conversation with AI. Ask questions, get creative suggestions, or solve problems together.
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        flex: 1,
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        p: 2,
        gap: 2,
        backgroundColor: "#ffffff",
        backgroundImage: `
          repeating-linear-gradient(
            0deg,
            transparent,
            transparent 35px,
            #f5f5f5 35px,
            #f5f5f5 70px
          )
        `,
      }}
    >
      {messages.map((message) => (
        <Box key={message.id}>
          <Box
            sx={{
              display: "flex",
              gap: 1.5,
              mb: 1,
            }}
          >
            <Avatar
              sx={{
                width: 32,
                height: 32,
                backgroundColor:
                  message.role === "assistant" ? "#10a37f" : "#f0f0f0",
                color: message.role === "assistant" ? "#ffffff" : "#565656",
                flexShrink: 0,
              }}
            >
              {message.role === "assistant" ? (
                <SmartToyIcon fontSize="small" />
              ) : (
                <PersonIcon fontSize="small" />
              )}
            </Avatar>

            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Typography
                variant="caption"
                sx={{
                  color: "#a0a0a0",
                  mb: 0.5,
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                {message.role === "assistant" ? "Assistant" : "You"}
              </Typography>

              <Paper
                elevation={0}
                sx={{
                  backgroundColor:
                    message.role === "user"
                      ? "#f0f0f0"
                      : "rgba(16, 163, 127, 0.05)",
                  border:
                    message.role === "user"
                      ? "1px solid #e5e5e5"
                      : "1px solid rgba(16, 163, 127, 0.2)",
                  p: 1.5,
                  borderRadius: 2,
                  borderBottomLeftRadius:
                    message.role === "assistant" ? 2 : 2,
                  borderBottomRightRadius:
                    message.role === "user" ? 2 : 2,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: "#1a1a1a",
                    lineHeight: 1.6,
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                  }}
                >
                  {message.content}
                </Typography>
              </Paper>

              <Typography
                variant="caption"
                sx={{
                  color: "#d1d5db",
                  mt: 0.5,
                  fontSize: "0.7rem",
                }}
              >
                {new Date(message.timestamp).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Typography>
            </Box>
          </Box>
        </Box>
      ))}

      {isLoading && (
        <Box sx={{ display: "flex", gap: 1.5 }}>
          <Avatar
            sx={{
              width: 32,
              height: 32,
              backgroundColor: "#10a37f",
              color: "#ffffff",
              flexShrink: 0,
            }}
          >
            <SmartToyIcon fontSize="small" />
          </Avatar>
          <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <Typography
              variant="caption"
              sx={{
                color: "#a0a0a0",
                mb: 0.5,
                fontSize: "0.75rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Assistant
            </Typography>
            <Paper
              elevation={0}
              sx={{
                backgroundColor: "rgba(16, 163, 127, 0.05)",
                border: "1px solid rgba(16, 163, 127, 0.2)",
                p: 1.5,
                borderRadius: 2,
              }}
            >
              <Box sx={{ display: "flex", gap: 1 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: "#10a37f",
                    animation: "bounce 1.4s infinite",
                    "@keyframes bounce": {
                      "0%, 80%, 100%": {
                        opacity: 0.3,
                        transform: "translateY(0)",
                      },
                      "40%": {
                        opacity: 1,
                        transform: "translateY(-8px)",
                      },
                    },
                  }}
                />
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: "#10a37f",
                    animation: "bounce 1.4s infinite",
                    animationDelay: "0.2s",
                    "@keyframes bounce": {
                      "0%, 80%, 100%": {
                        opacity: 0.3,
                        transform: "translateY(0)",
                      },
                      "40%": {
                        opacity: 1,
                        transform: "translateY(-8px)",
                      },
                    },
                  }}
                />
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: "#10a37f",
                    animation: "bounce 1.4s infinite",
                    animationDelay: "0.4s",
                    "@keyframes bounce": {
                      "0%, 80%, 100%": {
                        opacity: 0.3,
                        transform: "translateY(0)",
                      },
                      "40%": {
                        opacity: 1,
                        transform: "translateY(-8px)",
                      },
                    },
                  }}
                />
              </Box>
            </Paper>
          </Box>
        </Box>
      )}

      <div ref={messagesEndRef} />
    </Box>
  );
}
