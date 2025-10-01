import { google } from "@ai-sdk/google";
import { generateText } from "ai";
import { chromium } from "playwright";

export const maxDuration = 150;

async function captureScreenshot(url: string): Promise<string | null> {
  let browser = null;
  try {
    browser = await chromium.launch({
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--disable-accelerated-2d-canvas",
        "--no-first-run",
        "--no-zygote",
        "--disable-gpu",
      ],
    });

    const page = await browser.newPage();

    await page.setViewportSize({ width: 1200, height: 800 });

    await page.setExtraHTTPHeaders({
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    });

    await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });

    await page.waitForTimeout(3000);

    try {
      await page.waitForLoadState("networkidle", { timeout: 5000 });
    } catch {
      console.log("Network idle timeout, proceeding with screenshot");
    }

    const screenshot = await page.screenshot({
      type: "jpeg",
      fullPage: false,
      quality: 80,
    });

    console.log("screenshot generated");
    // Convert to base64
    const base64Screenshot = Buffer.from(screenshot).toString("base64");
    return base64Screenshot;
  } catch (error) {
    console.error("Error capturing screenshot:", error);
    return null;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

export async function POST(req: Request) {
  const { prompt, url }: { prompt?: string; url?: string } = await req.json();

  try {
    let finalPrompt = prompt || "";
    let screenshot: string | null = null;

    if (url) {
      console.log("Capturing screenshot for:", url);
      screenshot = await captureScreenshot(url);

      if (!screenshot) {
        return Response.json(
          {
            error:
              "Failed to capture website screenshot. Please check if the URL is accessible.",
          },
          { status: 400 }
        );
      }

      finalPrompt = `Create a landing page copy/clone that visually matches the website shown in the image.

${prompt ? `Additional Instructions: ${prompt}` : ""}

Requirements:
- Recreate the visual layout, color scheme, and design elements from the screenshot
- Maintain similar typography, spacing, and overall aesthetic
- Keep the same content structure and hierarchy
- Make it responsive and modern
- Use placeholder content that fits the theme
- Ensure all functionality works without external dependencies
- Create original content inspired by the visual design`;
    }

    // Prepare the generation request
    let generationConfig: Parameters<typeof generateText>[0];

    if (screenshot) {
      // Use messages format when we have a screenshot
      generationConfig = {
        model: google("gemini-2.5-flash"),
        system: `You are an expert web designer and developer. Generate complete, functional HTML pages based on user descriptions or visual references. 

IMPORTANT GUIDELINES:
- Create a complete HTML document with proper structure (<!DOCTYPE html>, <html>, <head>, <body>)
- Include inline CSS styles in a <style> tag in the <head> for better styling
- Use modern CSS techniques like flexbox, grid, and responsive design
- Include interactive elements when appropriate using inline JavaScript
- Make the designs visually appealing with good color schemes, typography, and layout
- Ensure the design is responsive and works on different screen sizes
- Use semantic HTML elements
- Add hover effects, animations, and transitions where appropriate
- Include realistic placeholder content that fits the theme
- Make sure all functionality works without external dependencies
- When provided with a visual reference, match the layout, colors, and design as closely as possible
- Focus on visual accuracy and professional appearance

Return ONLY the HTML code, no explanations or markdown formatting.`,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: finalPrompt,
              },
              {
                type: "image",
                image: `data:image/jpeg;base64,${screenshot}`,
              },
            ],
          },
        ],
      };
    } else {
      generationConfig = {
        model: google("gemini-2.5-flash"),
        system: `You are an expert web designer and developer. Generate complete, functional HTML pages based on user descriptions. 

IMPORTANT GUIDELINES:
- Create a complete HTML document with proper structure (<!DOCTYPE html>, <html>, <head>, <body>)
- Include inline CSS styles in a <style> tag in the <head> for better styling
- Use modern CSS techniques like flexbox, grid, and responsive design
- Include interactive elements when appropriate using inline JavaScript
- Make the designs visually appealing with good color schemes, typography, and layout
- Ensure the design is responsive and works on different screen sizes
- Use semantic HTML elements
- Add hover effects, animations, and transitions where appropriate
- Include realistic placeholder content that fits the theme
- Make sure all functionality works without external dependencies

Return ONLY the HTML code, no explanations or markdown formatting.`,
        prompt: finalPrompt,
      };
    }

    const result = await generateText(generationConfig);

    const htmlContent = result.text;
    const dataUrl = `data:text/html;charset=utf-8,${encodeURIComponent(
      htmlContent
    )}`;

    return Response.json({
      demo: dataUrl,
      html: htmlContent,
      sourceUrl: url || null,
      hasScreenshot: !!screenshot,
    });
  } catch (error) {
    console.error("Error generating HTML:", error);
    return Response.json(
      { error: "Failed to generate HTML content" },
      { status: 500 }
    );
  }
}
