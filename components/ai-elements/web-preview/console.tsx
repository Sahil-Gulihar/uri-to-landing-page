"use client";

import React from "react";

interface ConsoleLog {
  level: "log" | "warn" | "error";
  message: string;
  timestamp: Date;
}

interface WebPreviewConsoleProps extends React.HTMLAttributes<HTMLDivElement> {
  logs?: ConsoleLog[];
}

export function WebPreviewConsole({
  logs = [],
  className,
  ...props
}: WebPreviewConsoleProps) {
  const formatTime = (timestamp: Date) => {
    return timestamp.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      fractionalSecondDigits: 3,
    });
  };

  const getLogIcon = (level: ConsoleLog["level"]) => {
    switch (level) {
      case "error":
        return "❌";
      case "warn":
        return "⚠️";
      default:
        return "ℹ️";
    }
  };

  const getLogColor = (level: ConsoleLog["level"]) => {
    switch (level) {
      case "error":
        return "text-destructive";
      case "warn":
        return "text-yellow-600 dark:text-yellow-400";
      default:
        return "text-foreground";
    }
  };

  return (
    <div
      className={`bg-black text-green-400 font-mono text-xs h-48 overflow-y-auto p-2 border-t ${className}`}
      {...props}
    >
      <div className="text-gray-400 border-b border-gray-700 pb-1 mb-2">
        Console
      </div>

      {logs.length === 0 ? (
        <div className="text-gray-500 italic">No console output</div>
      ) : (
        <div className="space-y-1">
          {logs.map((log, index) => (
            <div key={index} className="flex gap-2 leading-relaxed">
              <span className="text-gray-500 shrink-0">
                {formatTime(log.timestamp)}
              </span>
              <span className="shrink-0">{getLogIcon(log.level)}</span>
              <span className={`break-all ${getLogColor(log.level)}`}>
                {log.message}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
