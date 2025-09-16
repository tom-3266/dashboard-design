# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Install dependencies
npm i

# Start development server (runs on port 3000)
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

## Architecture Overview

This is a dual-mode dashboard application built with Next.js, supporting both admin and customer user interfaces. The core pattern is role-based rendering where the same layout components adapt content based on `userMode` state.

### Next.js App Structure

**app/layout.tsx**: Root layout with global CSS imports and metadata
**app/page.tsx**: Main page component (converted from App.tsx) containing:
- Central state: `activePage`, `userMode: "admin" | "customer"`, `sidebarOpen`
- Role-based page routing via `renderPage()` function
- User mode switching with `handleUserModeChange()`

### Component Architecture

**Layout System:**
- **DashboardSidebar**: Role-aware navigation with different menu items per user type
- **DashboardHeader**: Contains user mode switcher and contextual titles
- **Page Components**: DashboardPage, CustomersPage, CustomerDashboard as route destinations

### Key Patterns

**Role-Based Navigation**
- Admin menus: Dashboard, Analytics, Customers, Reports, Settings
- Customer menus: Dashboard, My Spending, My Orders, Profile, Settings
- Defined as arrays in DashboardSidebar.tsx (lines 23-37)

**Mock Data Structure**
- Components contain static data arrays ready for API replacement
- Examples: `customers` array in CustomersPage, `monthlySpending` in CustomerDashboard
- All data is currently mock/placeholder

**UI Component System**
- Built on Radix UI primitives with Tailwind CSS
- 50+ pre-built UI components in `src/components/ui/`
- Uses `cn()` utility function from `@/lib/utils` for Tailwind class merging
- Responsive design with mobile-first approach and `lg:` breakpoints

### Technology Stack

- **Framework**: Next.js 15 + React 18 + TypeScript
- **UI**: Radix UI + Tailwind CSS + Lucide React icons
- **Charts**: Recharts for data visualization
- **Forms**: React Hook Form
- **Theming**: Next Themes

### Import Paths

The project uses TypeScript path aliases:
- `@/*` → `src/*`
- `@/components/*` → `src/components/*`
- `@/lib/*` → `src/lib/*`

All UI components import from `@/components/ui/*` and use `@/lib/utils` for the `cn()` function.

### Project Context

This project implements a Figma design (original available at https://www.figma.com/design/XaHAHgJzctlDtRGhsxLYFq/Dashboard-Design). The codebase includes ESLint configuration but no testing framework.