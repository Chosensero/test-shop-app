# Modern Shop Application

High-performance E-commerce storefront with Next.js 15, minimalist Black/White/Burgundy theme, DummyJSON API, and Zustand for state.

## Features

- **Auth:** JWT login with DummyJSON API  
- **Catalog:** Dynamic grid, category filters, real-time search  
- **Persistent State:** Cart & session via Zustand + localStorage  
- **Images:** Optimized with Next.js Image  
- **Styling:** Responsive SCSS Modules, shared design tokens  
- **Docker:** Production-ready containerization  

## Tech Stack

- Next.js 15 (App Router)  
- Zustand  
- SCSS Modules  
- Axios  
- Docker  
- DummyJSON API  

## Getting Started

**Prerequisites:** Node.js 20+, npm/yarn, Docker (optional)

**Install & Run:**
```bash
git clone https://github.com/your-username/my-shop-app.git
cd my-shop-app
npm install
npm run dev

Access: http://localhost:3000

Auth for testing:
Username: emilys
Password: emilyspass

Docker:

docker build -t shop-app .
docker run -p 3000:3000 shop-app
Project Structure
src/
├── app/          # Next.js App Router
├── components/   # UI Components
├── services/     # API & Axios
├── store/        # Zustand stores
├── styles/       # SCSS & variables
└── types/        # TypeScript types