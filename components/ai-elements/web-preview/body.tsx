"use client";

import React, { useState } from "react";
import { useWebPreview } from "./index";

interface WebPreviewBodyProps
  extends Omit<React.IframeHTMLAttributes<HTMLIFrameElement>, "loading"> {
  loading?: React.ReactNode;
}

export function WebPreviewBody({
  loading,
  className,
  src: propSrc,
  ...props
}: WebPreviewBodyProps) {
  const { url } = useWebPreview();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const effectiveSrc = propSrc || url;

  const handleLoad = () => {
    setIsLoading(false);
    setError(null);
  };

  const handleError = () => {
    setIsLoading(false);
    setError("Failed to load content");
  };

  return (
    <div className="relative flex-1 bg-background">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-10">
          {loading || (
            <div className="flex items-center gap-2 text-muted-foreground">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-current"></div>
              <span>Loading...</span>
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
          <div className="text-center">
            <div className="text-destructive mb-2">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="mx-auto"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
                <line x1="9" x2="9.01" y1="9" y2="9" />
                <line x1="15" x2="15.01" y1="9" y2="9" />
              </svg>
            </div>
            <p className="text-destructive font-medium">{error}</p>
            <p className="text-muted-foreground text-sm mt-1">
              Please check the URL and try again
            </p>
          </div>
        </div>
      )}

      <iframe
        src={effectiveSrc}
        onLoad={handleLoad}
        onError={handleError}
        className={`w-full h-full border-0 ${className}`}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        {...props}
      />
    </div>
  );
}
