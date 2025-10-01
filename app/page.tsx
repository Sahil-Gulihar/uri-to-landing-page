"use client";

import {
  WebPreview,
  WebPreviewBody,
  WebPreviewNavigation,
  WebPreviewUrl,
  WebPreviewBackButton,
  WebPreviewForwardButton,
  WebPreviewRefreshButton,
  WebPreviewFullScreenButton,
} from "@/components/ai-elements/web-preview";
import { useState } from "react";
import {
  Input,
  PromptInputTextarea,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Loader } from "@/components/ai-elements/loader";

export default function WebDesignGenerator() {
  const [previewUrl, setPreviewUrl] = useState("");
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [hasScreenshot, setHasScreenshot] = useState(false);
  const [generatedHtml, setGeneratedHtml] = useState<string>("");
  const [showCode, setShowCode] = useState(false);

  const detectUrl = (text: string): string | null => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const matches = text.match(urlRegex);
    return matches ? matches[0] : null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    const detectedUrl = detectUrl(prompt);
    const currentPrompt = prompt;

    setPrompt("");
    setIsGenerating(true);

    try {
      const requestBody = detectedUrl
        ? {
            url: detectedUrl,
            prompt: currentPrompt.replace(detectedUrl, "").trim() || undefined,
          }
        : { prompt: currentPrompt };

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (data.error) {
        console.error("Generation failed:", data.error);
        alert(`Failed to generate design: ${data.error}`);
      } else {
        setPreviewUrl(data.demo || "");
        setSourceUrl(data.sourceUrl || null);
        setHasScreenshot(data.hasScreenshot || false);
        setGeneratedHtml(data.html || "");
        console.log("Generation finished:", data);
      }
    } catch (error) {
      console.error("Generation failed:", error);
      alert("Failed to generate design. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const detectedUrl = detectUrl(prompt);

  return (
    <div className="max-w-6xl mx-auto p-6 h-screen flex flex-col">
      <div className="flex-1 mb-4 min-h-0">
        {isGenerating ? (
          <div className="flex flex-col items-center justify-center h-full border rounded-lg bg-gray-50 dark:bg-gray-900">
            <Loader size="lg" />
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              {detectedUrl
                ? "Taking screenshot and analyzing website design..."
                : "Generating your web design, this may take a few seconds..."}
            </p>
            {detectedUrl && (
              <p className="mt-2 text-sm text-blue-600 dark:text-blue-400">
                Detected URL: {detectedUrl}
              </p>
            )}
          </div>
        ) : previewUrl ? (
          <div className="h-full">
            <div className="mb-2 flex justify-between items-center">
              {sourceUrl ? (
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 flex-1 mr-2">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      {hasScreenshot ? (
                        <svg
                          className="h-4 w-4 text-green-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="h-4 w-4 text-gray-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                          />
                        </svg>
                      )}
                      <span className="font-medium text-blue-700 dark:text-blue-300">
                        {hasScreenshot
                          ? "Generated from visual analysis"
                          : "Generated from content analysis"}
                      </span>
                    </div>
                    <span className="text-gray-600 dark:text-gray-400">•</span>
                    <span className="text-blue-600 dark:text-blue-400">
                      Source: {sourceUrl}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex-1"></div>
              )}
              <button
                onClick={() => setShowCode(!showCode)}
                className="text-sm px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors flex items-center gap-1"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
                {showCode ? "Show Preview" : "View Code"}
              </button>
            </div>

            {showCode ? (
              <div className="h-full border rounded-lg bg-gray-900 text-green-400 font-mono text-sm overflow-auto">
                <div className="p-4">
                  <div className="flex items-center justify-between mb-4 border-b border-gray-700 pb-2">
                    <span className="text-gray-300 font-semibold">
                      Generated HTML
                    </span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(generatedHtml);
                        alert("HTML copied to clipboard!");
                      }}
                      className="text-xs px-2 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded transition-colors"
                    >
                      Copy Code
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap break-all text-xs leading-relaxed">
                    {generatedHtml}
                  </pre>
                </div>
              </div>
            ) : (
              <WebPreview defaultUrl={previewUrl} className="h-full">
                <WebPreviewNavigation>
                  <WebPreviewBackButton />
                  <WebPreviewForwardButton />
                  <WebPreviewRefreshButton />
                  <WebPreviewUrl />
                  <WebPreviewFullScreenButton />
                </WebPreviewNavigation>
                <WebPreviewBody src={previewUrl} />
              </WebPreview>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full border rounded-lg bg-gray-50 dark:bg-gray-900 text-gray-500 dark:text-gray-400">
            <div className="text-center">
              <svg
                className="mx-auto h-16 w-16 mb-4 opacity-50"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <p className="text-lg font-medium">
                Your generated website will appear here
              </p>
              <p className="text-sm mt-1">
                Describe your idea or paste a URL below to get started
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {detectedUrl && (
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3">
            <div className="flex items-center gap-2 text-sm text-green-700 dark:text-green-300">
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
              <span className="font-medium">URL Detected:</span>
              <span className="font-mono">{detectedUrl}</span>
            </div>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">
              Will capture screenshot and analyze visual design
            </p>
          </div>
        )}

        <Input onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto">
          <PromptInputTextarea
            value={prompt}
            placeholder="Describe your website idea or paste a URL to copy its design... "
            onChange={(e) => setPrompt(e.currentTarget.value)}
            className="pr-12 min-h-[100px] text-base"
            rows={4}
          />

          <PromptInputSubmit
            status={isGenerating ? "streaming" : "ready"}
            disabled={isGenerating || !prompt.trim()}
            className="absolute bottom-2 right-2"
          />
        </Input>
      </div>
    </div>
  );
}
