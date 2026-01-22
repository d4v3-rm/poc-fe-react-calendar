# 📅 poc-fe-react-calendar

<p align="center">
  <strong>Calendar & agenda frontend proof-of-concept</strong><br/>
  Teams-inspired experience built with React, TypeScript, Ant Design, Redux Toolkit, and i18n.
</p>

<p align="center">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-7.x-646CFF?logo=vite&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-19.x-149ECA?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white" />
  <img alt="Ant Design" src="https://img.shields.io/badge/Ant%20Design-6.x-1677FF?logo=antdesign&logoColor=white" />
  <img alt="Redux Toolkit" src="https://img.shields.io/badge/Redux%20Toolkit-2.x-764ABC?logo=redux&logoColor=white" />
  <img alt="i18next" src="https://img.shields.io/badge/i18next-25.x-26A69A" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-green" />
</p>

---

## ✨ Why this project exists

`poc-fe-react-calendar` is a production-oriented frontend POC for managing appointments in multiple time scopes:

- 📆 Day view
- 🗓️ Week view
- 🧩 Month view
- 🧭 Year view

The goal is to demonstrate a clean architecture with:

- centralized design tokens and dark/light theming
- strongly typed state and forms
- localization-ready UX
- maintainable modular feature structure

---

## 🧠 What it delivers

- ✅ Appointment CRUD (create, update, delete)
- ✅ Date navigation and focused period handling
- ✅ Multi-view calendar rendering (day/week/month/year)
- ✅ Appointment filtering and free-text search (title/description/location)
- ✅ Recurring events (daily/weekly/monthly/yearly with interval and optional end date)
- ✅ Drag-and-drop rescheduling across day/week/month/year views
- ✅ Theme switch (light/dark) via preferences modal
- ✅ Language switch (Italian/English)
- ✅ Local persistence for appointments and user preferences
- ✅ Zod-based validation integrated with React Hook Form
- ✅ Automated tests with Vitest + React Testing Library
- ✅ CI workflow for lint, typecheck, test, and build
- ✅ Production chunk splitting strategy for improved bundle delivery

---

## 🖼️ UI preview

<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/preview-day.png" alt="Day View" width="100%" />
      <br/>
      <sub><b>Day View</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/preview-week.png" alt="Week View" width="100%" />
      <br/>
      <sub><b>Week View</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="assets/preview-month.png" alt="Month View" width="100%" />
      <br/>
      <sub><b>Month View</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/preview-year.png" alt="Year View" width="100%" />
      <br/>
      <sub><b>Year View</b></sub>
    </td>
  </tr>
</table>

---

## 🏗️ Architecture at a glance

```mermaid
flowchart LR
    UI[Agenda UI Components] --> CTRL[useAgendaController]
    CTRL --> CAL[calendarSlice]
    CTRL --> APP[appointmentsSlice]
    APP --> LS1[(localStorage appointments)]
    ROOT[RootProviders] --> ANTD[AntD ConfigProvider + Theme]
    ROOT --> I18N[i18next]
    ROOT --> LS2[(localStorage theme/language)]
    UI --> FORM[AppointmentFormModal<br/>React Hook Form + Zod]
```

### Core layers

| Layer | Responsibility |
|---|---|
| `features/agenda` | Screens, toolbar, modal interaction, view switching |
| `features/calendar` | Current view and focused date navigation state |
| `features/appointments` | Appointment domain state + persistence seed/load |
| `theme` | Color system, Ant Design tokens, layout style helpers |
| `i18n` | Translation resources and language detection/persistence |
| `lib/date.ts` | Dayjs setup + date/range utility functions |

---

## 🧱 Tech stack

| Area | Technologies |
|---|---|
| Build Tool | `Vite` |
| Frontend | `React 19`, `TypeScript` |
| UI | `Ant Design`, `@ant-design/icons` |
| State | `Redux Toolkit`, `react-redux` |
| Forms & Validation | `react-hook-form`, `zod`, `@hookform/resolvers` |
| Date Handling | `dayjs` |
| Localization | `i18next`, `react-i18next` |
| Code Quality | `eslint`, `tsc` |

---

## 🚀 Getting started

### Prerequisites

- `Node.js >= 20`
- `npm >= 10`

### Install

```bash
npm install
```

### Run in development

```bash
npm run dev
```

Local URL: `http://localhost:5173`

### Build production bundle

```bash
npm run build
```

---

## 🛠️ Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run lint` | Run ESLint checks |
| `npm run typecheck` | Run TypeScript project checks |
| `npm run test` | Run automated tests with Vitest |
| `npm run test:watch` | Run tests in watch mode |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview built app locally |

---

## 🎨 Theming and design tokens

The project uses a centralized theme strategy so visual behavior is not scattered across feature files.

| File | Role |
|---|---|
| `src/theme/colors.ts` | Semantic palette for light/dark mode + appointment color presets |
| `src/theme/antdTheme.ts` | Global and component-level Ant Design token mapping |
| `src/theme/layout.ts` | Shared style helpers for cards, lists, view blocks, and modal sections |

### Ant Design token coverage

`createAntdTheme` defines tokens for key components used by the app, including:

- `Layout`
- `Card`
- `Button`
- `Segmented`
- `Modal`
- `Input`
- `Select`
- `DatePicker`
- `Collapse`
- `Form`
- `List`
- `Tag`
- `Switch`
- `Typography`

---

## 🌍 Localization

Supported languages:

- 🇮🇹 Italian (`it`)
- 🇬🇧 English (`en`)

Key files:

- `src/i18n/config.ts`
- `src/i18n/resources.ts`

Behavior:

- language is detected from `localStorage` first, then browser language
- dayjs locale is synced with i18n language
- selected language is persisted automatically

---

## 💾 Persistence model

The app stores user data and preferences in browser localStorage.

| Storage key | Purpose |
|---|---|
| `poc_fe_react_calendar_appointments_v1` | Serialized appointment list |
| `poc_fe_react_calendar_color_mode` | Saved UI mode (`light` / `dark`) |
| `poc_fe_react_calendar_i18n_language` | Saved app language (`it` / `en`) |

---

## 🧾 Domain model

```ts
interface Appointment {
  id: string;
  title: string;
  description: string;
  location: string;
  start: string; // ISO datetime
  end: string;   // ISO datetime
  allDay: boolean;
  color: string;
  recurrence: {
    frequency: 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';
    interval: number;
    until: string | null;
  };
  sourceId?: string; // populated for generated recurring occurrences
}
```

Validation is enforced in the appointment modal through a Zod schema.

---

## 📁 Project structure

<details>
  <summary><strong>Expand folder map</strong></summary>

```text
src/
  app/
    hooks.ts
    store.ts
    providers/
      RootProviders.tsx
      AppearanceContext.ts

  features/
    agenda/
      components/
      hooks/
      views/
    appointments/
      appointmentsSlice.ts
      types.ts
    calendar/
      calendarSlice.ts

  i18n/
    config.ts
    resources.ts

  lib/
    date.ts

  theme/
    colors.ts
    antdTheme.ts
    layout.ts
    bootstrap.ts
```
</details>

---

## ✅ Quality gates

This repository currently includes:

- lint checks with ESLint
- strict type checks via `tsc -b`
- automated unit/component tests via Vitest + RTL
- production build verification via Vite
- CI workflow (`.github/workflows/ci.yml`) with lint/typecheck/test/build

Run the full local gate:

```bash
npm run lint && npm run typecheck && npm run test && npm run build
```

---

## ⚠️ Known limitations

- No backend/API integration (client-side persistence only)
- No authentication/authorization
- Recurring event editing currently applies to the whole series (not single-occurrence exceptions)
- No timezone conversion UI for cross-region scheduling

---

## 🗺️ Suggested next steps

- Add API integration and server-side persistence
- Support single-occurrence override for recurring events
- Add role-based access and authentication
- Add optional notifications/reminders (email/push/in-app)
- Add import/export support (ICS/CSV)

---

## 📄 License

Distributed under the **MIT** license.

See `LICENSE` for details.
