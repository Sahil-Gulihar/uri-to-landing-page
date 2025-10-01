"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface WebPreviewContextType {
  url: string;
  setUrl: (url: string) => void;
  canGoBack: boolean;
  canGoForward: boolean;
  goBack: () => void;
  goForward: () => void;
  refresh: () => void;
  fullScreen: boolean;
  setFullScreen: (fullScreen: boolean) => void;
}

const WebPreviewContext = createContext<WebPreviewContextType | undefined>(
  undefined
);

export function useWebPreview() {
  const context = useContext(WebPreviewContext);
  if (!context) {
    throw new Error("useWebPreview must be used within a WebPreview component");
  }
  return context;
}

interface WebPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultUrl?: string;
  onUrlChange?: (url: string) => void;
  children: React.ReactNode;
}

export function WebPreview({
  defaultUrl = "",
  onUrlChange,
  children,
  className,
  ...props
}: WebPreviewProps) {
  const [url, setUrlState] = useState(defaultUrl);
  const [history, setHistory] = useState<string[]>([defaultUrl]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [fullScreen, setFullScreen] = useState(false);

  const setUrl = useCallback(
    (newUrl: string) => {
      setUrlState(newUrl);
      onUrlChange?.(newUrl);

      // Update history
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(newUrl);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    },
    [history, historyIndex, onUrlChange]
  );

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;

  const goBack = useCallback(() => {
    if (canGoBack) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setUrlState(history[newIndex]);
      onUrlChange?.(history[newIndex]);
    }
  }, [canGoBack, historyIndex, history, onUrlChange]);

  const goForward = useCallback(() => {
    if (canGoForward) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setUrlState(history[newIndex]);
      onUrlChange?.(history[newIndex]);
    }
  }, [canGoForward, historyIndex, history, onUrlChange]);

  const refresh = useCallback(() => {
    // Force refresh by updating the URL with a timestamp
    const currentUrl = url;
    setUrlState("");
    setTimeout(() => setUrlState(currentUrl), 0);
  }, [url]);

  const contextValue = {
    url,
    setUrl,
    canGoBack,
    canGoForward,
    goBack,
    goForward,
    refresh,
    fullScreen,
    setFullScreen,
  };

  return (
    <WebPreviewContext.Provider value={contextValue}>
      <div
        className={`relative flex flex-col border rounded-lg bg-background overflow-hidden ${
          fullScreen ? "fixed inset-0 z-50" : ""
        } ${className}`}
        {...props}
      >
        {children}
      </div>
    </WebPreviewContext.Provider>
  );
}

// Re-export all components
export {
  WebPreviewNavigation,
  WebPreviewNavigationButton,
  WebPreviewBackButton,
  WebPreviewForwardButton,
  WebPreviewRefreshButton,
  WebPreviewFullScreenButton,
} from "./navigation";
export { WebPreviewUrl } from "./url";
export { WebPreviewBody } from "./body";
export { WebPreviewConsole } from "./console";
