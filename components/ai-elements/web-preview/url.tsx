"use client";

import React, { useState } from "react";
import { useWebPreview } from "./index";

interface WebPreviewUrlProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  src?: string;
}

export function WebPreviewUrl({
  src,
  className,
  ...props
}: WebPreviewUrlProps) {
  const { url, setUrl } = useWebPreview();
  const [inputValue, setInputValue] = useState(src || url);

  React.useEffect(() => {
    setInputValue(src || url);
  }, [src, url]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue !== url) {
      setUrl(inputValue);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex-1">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={handleSubmit}
        placeholder="Enter URL..."
        className={`w-full px-3 py-1 text-sm bg-background border rounded focus:outline-none focus:ring-2 focus:ring-ring ${className}`}
        {...props}
      />
    </form>
  );
}
