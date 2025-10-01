"use client";

import React from "react";

interface LoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg";
  variant?: "spinner" | "dots" | "pulse";
}

export function Loader({
  size = "md",
  variant = "spinner",
  className,
  ...props
}: LoaderProps) {
  const getSizeClass = () => {
    switch (size) {
      case "sm":
        return "h-4 w-4";
      case "lg":
        return "h-8 w-8";
      case "md":
      default:
        return "h-6 w-6";
    }
  };

  const renderSpinner = () => (
    <div
      className={`animate-spin rounded-full border-b-2 border-current ${getSizeClass()} ${className}`}
      {...props}
    />
  );

  const renderDots = () => (
    <div className={`flex space-x-1 ${className}`} {...props}>
      <div
        className={`rounded-full bg-current animate-pulse ${getSizeClass()}`}
        style={{ animationDelay: "0ms" }}
      />
      <div
        className={`rounded-full bg-current animate-pulse ${getSizeClass()}`}
        style={{ animationDelay: "150ms" }}
      />
      <div
        className={`rounded-full bg-current animate-pulse ${getSizeClass()}`}
        style={{ animationDelay: "300ms" }}
      />
    </div>
  );

  const renderPulse = () => (
    <div
      className={`rounded-full bg-current animate-pulse ${getSizeClass()} ${className}`}
      {...props}
    />
  );

  switch (variant) {
    case "dots":
      return renderDots();
    case "pulse":
      return renderPulse();
    case "spinner":
    default:
      return renderSpinner();
  }
}
