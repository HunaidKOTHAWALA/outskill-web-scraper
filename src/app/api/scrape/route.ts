import { NextRequest, NextResponse } from "next/server";
import FirecrawlApp from "@mendable/firecrawl-js";
import OpenAI from "openai";

// Initialize apps (they will throw if keys are missing)
// We instantiate inside the handler to gracefully catch errors if keys are missing
export async function POST(req: NextRequest) {
  try {
    const { url, prompt } = await req.json();

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    if (!process.env.FIRECRAWL_API_KEY) {
      return NextResponse.json(
        { error: "FIRECRAWL_API_KEY is not set in environment variables" },
        { status: 500 }
      );
    }

    const firecrawl = new FirecrawlApp({ apiKey: process.env.FIRECRAWL_API_KEY });
    
    // Step 1: Scrape URL
    console.log(`Scraping URL: ${url}`);
    
    // In newer Firecrawl SDKs, scrapeUrl is under the v1 object, or the response structure might be slightly different.
    // Let's use firecrawl.v1.scrapeUrl if available, otherwise firecrawl.scrapeUrl
    const scrapeMethod = firecrawl.v1 
      ? firecrawl.v1.scrapeUrl.bind(firecrawl.v1) 
      : (firecrawl as any).scrapeUrl.bind(firecrawl);
    
    const scrapeResult = await scrapeMethod(url, {
      formats: ["markdown"],
    });

    if (!scrapeResult.success) {
      return NextResponse.json(
        { error: "Failed to scrape the URL", details: scrapeResult.error },
        { status: 500 }
      );
    }

    const markdown = scrapeResult.markdown || (scrapeResult.data && scrapeResult.data.markdown) || "No markdown content retrieved.";
    
    // Step 2: AI Processing (Optional)
    let aiResult = null;
    
    if (prompt && process.env.OPENAI_API_KEY) {
      console.log("Analyzing with OpenAI...");
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are an expert data extractor. Given the markdown content of a webpage, execute the user's extraction prompt accurately and concisely. Return the data structured beautifully in Markdown format."
          },
          {
            role: "user",
            content: `Extraction Prompt:\n${prompt}\n\nWebpage Content:\n${markdown}`
          }
        ],
      });
      
      aiResult = completion.choices[0]?.message?.content || null;
    } else if (prompt && !process.env.OPENAI_API_KEY) {
      aiResult = "OPENAI_API_KEY is not set. Skipped AI analysis.";
    }

    return NextResponse.json({
      success: true,
      data: {
        markdown,
        aiAnalysis: aiResult,
      }
    });

  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: error.message || "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
