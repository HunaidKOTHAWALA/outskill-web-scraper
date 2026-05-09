# Skyscraper (Outskill Scraper)

Skyscraper is a premium, fully-functional web scraping and AI analysis dashboard. Built on Next.js, it combines the powerful scraping capabilities of **Firecrawl** with the advanced data extraction intelligence of **OpenAI** to instantly turn any webpage into structured, actionable insights.

![Dashboard Preview](https://via.placeholder.com/1200x600/1e1e2f/ffffff?text=Premium+Dark-Mode+Dashboard)

## 🌟 Features

- **Smart Web Scraping:** Extracts clean, well-formatted Markdown from any URL using the Mendable Firecrawl SDK.
- **AI-Powered Extraction:** Employs OpenAI's `gpt-4o-mini` to analyze the scraped content and return specific structured data based on your custom prompts.
- **Premium UI/UX:** A stunning, dark-mode glassmorphic interface built with Tailwind CSS, Shadcn UI, and modern typography (Google Outfit font).
- **Interactive Results:** View your raw Markdown data and your AI analysis side-by-side in responsive, beautiful result cards.

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/en/) (v18.x or later recommended)
- A [Firecrawl API Key](https://firecrawl.dev)
- An [OpenAI API Key](https://platform.openai.com)

### Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd "Outskill Scraper"
   ```

2. **Install the dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Open the `.env.local` file in the root directory (or create it if it doesn't exist) and add your API keys:
   ```env
   FIRECRAWL_API_KEY=your_firecrawl_api_key_here
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```

5. **Open the Dashboard:**
   Open your browser and navigate to [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

## 💡 How to Use

1. **Target URL:** Paste the URL of the webpage you want to scrape into the *Target URL* field.
2. **Extraction Prompt (Optional):** If you want AI to parse the website, describe exactly what you want it to do in this field (e.g., *"Extract all pricing plans and features and format them as a JSON array"*). If left blank, the tool will just return the raw Markdown.
3. **Scrape & Analyze:** Click the button to start the job. The tool makes a single request to Firecrawl to get the page content, followed by a single request to OpenAI to process it.
4. **View Results:** The extracted AI analysis and raw Markdown will appear in two separate glassmorphic cards at the bottom of the page.

## 🛠 Tech Stack

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS + custom OKLCH color palettes
- **UI Components:** Shadcn UI, Lucide React Icons
- **Scraping Engine:** `@mendable/firecrawl-js`
- **AI Engine:** `openai` Node.js SDK
- **Typography:** `next/font/google` (Outfit)

## 📝 License

This project is open-source and available for custom modifications.
