# Keyword Research Automation - Frontend

Next.js frontend with TypeScript and Tailwind CSS for the Keyword Research Automation Tool.

## Features

- 🔍 **Search Interface**: Simple, intuitive keyword input
- 📊 **Real-time Stats**: Live statistics and metrics
- 📈 **Visual Charts**: Interactive data visualizations with Recharts
- 📋 **Sortable Tables**: Advanced filtering and sorting
- 💾 **CSV Export**: One-click export functionality
- ⚡ **Auto-refresh**: Polls backend for updates during processing

## Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Start Development Server

```bash
npm run dev
```

Frontend will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Main dashboard
│   │   ├── providers.tsx       # React Query provider
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── KeywordInput.tsx    # Search input form
│   │   ├── KeywordTable.tsx    # Results table with filters
│   │   ├── TrendChart.tsx      # Data visualization
│   │   ├── StatsCards.tsx      # Statistics cards
│   │   └── ExportButton.tsx    # CSV export button
│   ├── hooks/
│   │   └── useKeywordResearch.ts  # React Query hooks
│   └── lib/
│       └── api.ts              # API client & types
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## Features Breakdown

### KeywordInput Component
- Accepts seed keyword
- Triggers research via API
- Shows loading states
- Validation & error handling

### StatsCards Component
- Total keywords found
- Average search volume
- Average difficulty score
- Source breakdown

### KeywordTable Component
- Sortable columns (keyword, volume, difficulty)
- Filter by source (Google, PAA, Reddit)
- Search within results
- Click-to-visit URLs
- Color-coded difficulty levels

### TrendChart Component
- Bar chart visualization
- Source comparison
- Average metrics per source
- Responsive design

### ExportButton Component
- Downloads CSV file
- Includes all keyword data
- Timestamped filenames

## API Integration

The frontend communicates with the Django backend via REST API:

- `POST /api/research/` - Start new research
- `GET /api/research/{id}/` - Get research status & keywords
- `GET /api/research/{id}/stats/` - Get statistics
- `GET /api/research/{id}/export/` - Download CSV

## Technologies

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **React Query**: Data fetching & caching
- **Recharts**: Chart library
- **Axios**: HTTP client

## Development

### Adding New Components

```tsx
// src/components/MyComponent.tsx
'use client'

export default function MyComponent() {
  return <div>My Component</div>
}
```

### Adding New API Endpoints

```ts
// src/lib/api.ts
export const myNewEndpoint = async () => {
  const response = await api.get('/my-endpoint/')
  return response.data
}
```

### Styling with Tailwind

```tsx
<div className="bg-white rounded-lg shadow-sm border p-6">
  <h2 className="text-xl font-semibold text-gray-900">Title</h2>
</div>
```

## Troubleshooting

### CORS Errors
Make sure Django backend has CORS configured:
- Check `CORS_ALLOWED_ORIGINS` in Django settings
- Ensure both servers are running

### API Connection Failed
- Verify `NEXT_PUBLIC_API_URL` in `.env.local`
- Check backend is running on correct port
- Test API manually: `curl http://localhost:8000/api/research/`

### Build Errors
```bash
rm -rf .next node_modules
npm install
npm run dev
```

## Performance

- React Query caching reduces API calls
- Polling stops when research completes
- Memoized table filtering/sorting
- Lazy loading for charts

## License

MIT

