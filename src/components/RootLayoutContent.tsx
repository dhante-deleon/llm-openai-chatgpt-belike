"use client";

import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "@/lib/theme";
import { ReactNode } from "react";

export default function RootLayoutContent({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
