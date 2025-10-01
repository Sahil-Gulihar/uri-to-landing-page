"use client";

import React from "react";
import { useWebPreview } from "./index";

interface WebPreviewNavigationProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function WebPreviewNavigation({
  children,
  className,
  ...props
}: WebPreviewNavigationProps) {
  return (
    <div
      className={`flex items-center gap-2 p-2 border-b bg-muted/50 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

interface WebPreviewNavigationButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  tooltip?: string;
  children: React.ReactNode;
}

export function WebPreviewNavigationButton({
  tooltip,
  children,
  className,
  ...props
}: WebPreviewNavigationButtonProps) {
  return (
    <button
      className={`p-2 rounded hover:bg-accent hover:text-accent-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${className}`}
      title={tooltip}
      {...props}
    >
      {children}
    </button>
  );
}

export function WebPreviewBackButton({
  className,
  ...props
}: Omit<WebPreviewNavigationButtonProps, "children">) {
  const { canGoBack, goBack } = useWebPreview();

  return (
    <WebPreviewNavigationButton
      onClick={goBack}
      disabled={!canGoBack}
      tooltip="Go back"
      className={className}
      {...props}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="m15 18-6-6 6-6" />
      </svg>
    </WebPreviewNavigationButton>
  );
}

export function WebPreviewForwardButton({
  className,
  ...props
}: Omit<WebPreviewNavigationButtonProps, "children">) {
  const { canGoForward, goForward } = useWebPreview();

  return (
    <WebPreviewNavigationButton
      onClick={goForward}
      disabled={!canGoForward}
      tooltip="Go forward"
      className={className}
      {...props}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </WebPreviewNavigationButton>
  );
}

export function WebPreviewRefreshButton({
  className,
  ...props
}: Omit<WebPreviewNavigationButtonProps, "children">) {
  const { refresh } = useWebPreview();

  return (
    <WebPreviewNavigationButton
      onClick={refresh}
      tooltip="Refresh"
      className={className}
      {...props}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
        <path d="M3 21v-5h5" />
      </svg>
    </WebPreviewNavigationButton>
  );
}

export function WebPreviewFullScreenButton({
  className,
  ...props
}: Omit<WebPreviewNavigationButtonProps, "children">) {
  const { fullScreen, setFullScreen } = useWebPreview();

  return (
    <WebPreviewNavigationButton
      onClick={() => setFullScreen(!fullScreen)}
      tooltip={fullScreen ? "Exit full screen" : "Enter full screen"}
      className={className}
      {...props}
    >
      {fullScreen ? (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M8 3v3a2 2 0 0 1-2 2H3" />
          <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
          <path d="M3 16h3a2 2 0 0 1 2 2v3" />
          <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
        </svg>
      ) : (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 7V5a2 2 0 0 1 2-2h2" />
          <path d="M17 3h2a2 2 0 0 1 2 2v2" />
          <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
          <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
        </svg>
      )}
    </WebPreviewNavigationButton>
  );
}
