"use client";

import React from "react";

interface InputProps extends React.FormHTMLAttributes<HTMLFormElement> {
  onSubmit?: (e: React.FormEvent) => void;
  children: React.ReactNode;
}

export function Input({ onSubmit, children, className, ...props }: InputProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(e);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`relative ${className}`}
      {...props}
    >
      {children}
    </form>
  );
}

interface PromptInputTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  // Additional props can be added here if needed
}

export function PromptInputTextarea({
  className,
  ...props
}: PromptInputTextareaProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const form = e.currentTarget.closest("form");
      if (form) {
        const event = new Event("submit", { bubbles: true, cancelable: true });
        form.dispatchEvent(event);
      }
    }

    // Call original onKeyDown if provided
    props.onKeyDown?.(e);
  };

  return (
    <textarea
      className={`w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-background text-foreground placeholder-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${className}`}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
}

interface PromptInputSubmitProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  status?: "ready" | "streaming" | "disabled";
}

export function PromptInputSubmit({
  status = "ready",
  className,
  disabled,
  children,
  ...props
}: PromptInputSubmitProps) {
  const isDisabled =
    disabled || status === "disabled" || status === "streaming";

  const getIcon = () => {
    switch (status) {
      case "streaming":
        return (
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
        );
      case "ready":
      default:
        return (
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="m22 2-7 20-4-9-9-4Z" />
            <path d="M22 2 11 13" />
          </svg>
        );
    }
  };

  return (
    <button
      type="submit"
      disabled={isDisabled}
      className={`p-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white transition-colors ${className}`}
      {...props}
    >
      {children || getIcon()}
    </button>
  );
}
