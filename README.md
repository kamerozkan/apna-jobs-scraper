# Apna Jobs Scraper - India Jobs, Salaries and Companies

Scrape public job listings from Apna.co across India by keyword, city, work mode or direct URL. Extract job titles, companies, monthly salary ranges, locations, experience, English level and optional full job descriptions without login.

**[Run it on Apify Store](https://apify.com/kamerozkan/apna-jobs-scraper)**: no servers, no proxies to manage, results as JSON, CSV or Excel, or straight into your app through the API.

## Why use it

- Runs in the cloud on [Apify](https://apify.com/kamerozkan/apna-jobs-scraper); start it from the browser, the API, a schedule, or tools like Make, n8n and Zapier.
- Pay only for results. The current price and plan discounts are always on the [Store page](https://apify.com/kamerozkan/apna-jobs-scraper).
- Cap the cost of any run with the maximum cost per run setting.

## Quick start

1. Open the [Actor page](https://apify.com/kamerozkan/apna-jobs-scraper) and click **Try for free**.
2. Paste an input like the one below and click **Start**.
3. Download the dataset or read it over the API.

```json
{
  "queries": [
    "Python Developer"
  ],
  "includeDetails": true,
  "maxItems": 10
}
```

## Use it from code

Python ([examples/python_example.py](examples/python_example.py)), Node.js ([examples/node_example.js](examples/node_example.js)) and cURL ([examples/curl.sh](examples/curl.sh)) examples are in the `examples` folder. All of them need an [Apify API token](https://console.apify.com/settings/integrations).

## Use in n8n & Make

- **n8n:** Import [integrations/n8n-workflow.json](integrations/n8n-workflow.json) directly into your n8n workspace, set your `APIFY_TOKEN` environment variable (or Bearer token header), and click **Execute Workflow**.
- **Make / Zapier:** Call the Apify **Run an Actor** module with Actor ID `kamerozkan/apna-jobs-scraper` and the JSON input above, or POST to `https://api.apify.com/v2/acts/kamerozkan~apna-jobs-scraper/run-sync-get-dataset-items`.

## Use with AI Agents (Apify MCP)

This Actor works with Claude Desktop, Cursor, Windsurf and any MCP-compatible AI agent through the official [Apify MCP Server](https://mcp.apify.com). Copy [integrations/mcp-config.json](integrations/mcp-config.json) into your MCP client configuration and replace `YOUR_APIFY_TOKEN` with your token.

## Sample output

Real rows from a recent run, with any contact details masked. Full sample: [sample-output.json](sample-output.json).

```json
[
  {
    "jobId": "329724258",
    "title": "Financial Consultant",
    "company": "Kotak Life Insurance",
    "companyId": "555078",
    "companyLogoUrl": "https://apna-organization-logos.gumlet.io/production/logos/c6600496-e614-40af-b523-0b304ffa7d9d/6321637e18fb1d8aa84030b0.png?w=128",
    "location": "Work From Home",
    "city": null,
    "state": null,
    "postalCode": null,
    "salaryMinMonthlyInr": 20000,
    "salaryMaxMonthlyInr": 120000,
    "currency": "INR",
    "workMode": null,
    "employmentType": "Full Time",
    "experience": "Any experience",
    "experienceMonths": null,
    "englishLevel": "No English Required",
    "tags": [
      "Part Time",
      "Full Time",
      "Any experience",
      "No English Required"
    ],
    "industry": "Consulting",
    "occupationalCategory": "Finance Consulting",
    "datePosted": "2026-11-30T06:59:10.540Z",
    "validThrough": "2026-12-15",
    "directApply": true,
    "description": "Financial Consultant job opportunity.",
    "jobUrl": "https://apna.co/job/pune-region/financial-consultant-329724258",
    "searchQuery": null,
    "searchCity": null,
    "sourceUrl": "https://apna.co/jobs/work-from-home-jobs"
  }
]
```

## Support

Found a problem or need a field? Open an issue on the [Actor's Issues tab](https://apify.com/kamerozkan/apna-jobs-scraper/issues) and include your run link.

---
This repository holds usage examples and sample data. The Actor itself runs on Apify.
