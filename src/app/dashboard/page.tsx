"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Input } from "@/components/ui/input"
import { Loader2, Wand2, Link as LinkIcon, FileText } from "lucide-react"

export default function Page() {
  const [url, setUrl] = useState("")
  const [prompt, setPrompt] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ markdown?: string; aiAnalysis?: string; error?: string } | null>(null)

  const handleScrape = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url) return

    setLoading(true)
    setResult(null)

    try {
      const res = await fetch("/api/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, prompt }),
      })
      const data = await res.json()
      
      if (!res.ok) {
        setResult({ error: data.error || "An error occurred during scraping." })
      } else {
        setResult(data.data)
      }
    } catch (err: any) {
      setResult({ error: err.message || "Failed to fetch." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center gap-2 border-b border-white/5 bg-background/60 backdrop-blur-xl transition-all">
          <div className="flex items-center gap-2 px-3">
            <SidebarTrigger />
            <Separator
              orientation="vertical"
              className="mr-2 data-vertical:h-4 data-vertical:self-auto bg-white/10"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    Dashboard
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block text-white/20" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-foreground font-medium drop-shadow-sm">New Scrape</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="relative flex flex-1 flex-col gap-6 p-6 lg:p-10 overflow-hidden">
          {/* Animated background gradient */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background animate-gradient bg-[length:200%_200%] -z-10" />
          
          <div className="flex flex-col gap-2 max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Extract Web Data with AI</h1>
            <p className="text-muted-foreground">Provide a URL and an extraction prompt. We'll scrape the content and use AI to parse the exact data you need.</p>
          </div>

          <form onSubmit={handleScrape} className="flex flex-col gap-4 max-w-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-[0_0_30px_rgba(101,40,246,0.05)]">
            <div className="flex flex-col gap-2">
              <label htmlFor="url" className="text-sm font-medium text-foreground">Target URL</label>
              <div className="relative">
                <LinkIcon className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input 
                  id="url"
                  placeholder="https://example.com/pricing" 
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="pl-10 bg-background/50 border-white/10 focus-visible:ring-primary h-12"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="prompt" className="text-sm font-medium text-foreground">Extraction Prompt (Optional)</label>
              <textarea 
                id="prompt"
                placeholder="E.g. Extract the pricing plans and features into a JSON format." 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="flex min-h-[100px] w-full rounded-md border border-white/10 bg-background/50 px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading || !url}
              className="mt-2 flex h-12 items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground font-medium transition-all hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(101,40,246,0.4)] hover:shadow-[0_0_25px_rgba(101,40,246,0.6)]"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Wand2 className="h-5 w-5" />}
              {loading ? "Scraping & Analyzing..." : "Scrape & Analyze"}
            </button>
          </form>

          {/* Results Area */}
          {result && (
            <div className="flex flex-col gap-6 max-w-6xl mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {result.error ? (
                <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive">
                  <p className="font-medium">Error</p>
                  <p className="text-sm">{result.error}</p>
                </div>
              ) : (
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="flex flex-col gap-3 min-w-0">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <Wand2 className="h-5 w-5 text-primary" /> AI Analysis
                    </h3>
                    <div className="flex-1 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 p-5 overflow-auto max-h-[600px] scrollbar-thin">
                      {result.aiAnalysis ? (
                        <pre className="whitespace-pre-wrap text-sm font-sans">{result.aiAnalysis}</pre>
                      ) : (
                        <p className="text-muted-foreground italic text-sm">No AI analysis requested or available.</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-3 min-w-0">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <FileText className="h-5 w-5 text-muted-foreground" /> Raw Markdown
                    </h3>
                    <div className="flex-1 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 p-5 overflow-auto max-h-[600px] scrollbar-thin">
                      <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-mono">
                        {result.markdown}
                      </pre>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
