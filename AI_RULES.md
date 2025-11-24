# AI Editor Rules and Technical Guidelines

This document outlines the core technical stack and rules for developing and modifying this application.

## Tech Stack Overview

1.  **Framework:** Next.js (App Router)
2.  **Language:** TypeScript
3.  **Styling:** Tailwind CSS (Utility-first approach)
4.  **UI Library:** shadcn/ui (Built on Radix UI)
5.  **Icons:** `lucide-react`
6.  **State Management:** Standard React hooks (`useState`, `useReducer`, etc.)
7.  **Data Visualization:** Recharts (Installed for charting needs)
8.  **Code Structure:** Components in `components/`, utility functions in `lib/`, pages in `app/`.

## Library Usage Rules

| Feature | Recommended Library/Tool | Notes |
| :--- | :--- | :--- |
| **General UI Components** | shadcn/ui (Radix UI) | Always prioritize using or composing existing shadcn/ui components (`button`, `card`, `tooltip`, `dropdown-menu`, etc.). |
| **Styling** | Tailwind CSS | Use Tailwind utility classes exclusively for all styling. Ensure designs are responsive. |
| **Icons** | `lucide-react` | Use icons imported from `lucide-react`. |
| **Data Visualization** | Recharts | Use Recharts for any required charts or graphs. |
| **Utility Functions** | `lib/utils.ts` (`cn`) | Use the `cn` utility for combining Tailwind classes conditionally. |

## Development Principles

*   **Modularity:** Create a new file for every new component or hook. Keep components small and focused (ideally under 100 lines).
*   **Completeness:** All code changes must be complete, functional, and syntactically correct.
*   **Simplicity:** Favor simple, elegant solutions over complex, over-engineered ones.