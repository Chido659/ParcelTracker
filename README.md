# SwiftTrack Parcel Tracker

A parcel-tracking dashboard built with React, TypeScript, and Vite. It lists shipments, shows summary counts, and lets you search and filter by status. All data is local sample data, so the app doesn't talk to a backend.

## Table of Contents

- [Project Overview](#project-overview)
- [Technologies Used](#technologies-used)
- [Features](#features)
- [Project Structure](#project-structure)
- [Requirements](#requirements)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Build and Code Quality Checks](#build-and-code-quality-checks)
- [React Native and Flutter Implementation Considerations](#react-native-and-flutter-implementation-considerations)
- [Testing Considerations](#testing-considerations)
- [AI Tool Disclosure](#ai-tool-disclosure)
- [Data and Limitations](#data-and-limitations)

## Project Overview

SwiftTrack gives a merchant a single place to keep an eye on outgoing parcels. The page shows a row of summary cards, a searchable shipment list, and a status filter. Each row includes the tracking number, recipient, destination, status, estimated delivery date, and the latest update.

The project is a front-end demo. There is no server, database, or carrier integration behind it yet.

## Technologies Used

| Technology     | What it's used for                                  |
| -------------- | --------------------------------------------------- |
| React 19       | Building the interface from components              |
| TypeScript     | Typed data models and component props               |
| Vite           | Development server and production build             |
| oxlint         | Catching lint issues                                |
| CSS            | Styling, theming, and the responsive layout         |
| npm            | Installing packages and running project scripts     |

## Features

**Dashboard**

- Summary cards for total, in transit, out for delivery, delivered, and pending parcels
- Responsive layout that adapts between desktop and mobile

**Shipment list**

- Search by tracking number, recipient, or destination
- Filter by any status: Pending, In Transit, Out for Delivery, Delivered, or Delayed
- Estimated delivery date and latest update for every parcel
- Empty state with a clear action when no parcels match

## Project Structure

```text
parcel-tracker/
├── public/                   # Static assets served as-is
├── src/
│   ├── assets/               # Images and other imported assets
│   ├── components/
│   │   ├── EmptyState.tsx    # No-results message with clear action
│   │   ├── ParcelFilters.tsx # Search field and status filter
│   │   ├── ParcelTable.tsx   # Shipment list/table
│   │   ├── StatCard.tsx      # Summary count card
│   │   └── StatusBadge.tsx   # Colored status pill
│   ├── App.css               # Dashboard styles
│   ├── App.tsx               # Page layout, state, and filtering logic
│   ├── data.ts               # Parcel types and sample records
│   ├── index.css             # Global styles and theme variables
│   └── main.tsx              # React entry point
├── index.html                # HTML shell
├── package.json              # Scripts and dependencies
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite configuration
└── .oxlintrc.json            # Linter configuration
```

## Requirements

- Node.js 20.19+ or 22.12+
- npm, which ships with Node.js

## Installation

From the project folder, install the locked dependencies:

```bash
npm ci
```

## Running the Application

Start the Vite dev server:

```bash
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173/`. Leave that terminal running while you use the app. If a Vite server is already running for this project, either reuse its URL or stop it with `Ctrl+C` before starting another one.

## Build and Code Quality Checks

| Command           | What it does                                      |
| ----------------- | ------------------------------------------------- |
| `npm run build`   | Runs the TypeScript compiler, then builds with Vite |
| `npm run preview` | Serves the production build locally               |
| `npm run lint`    | Runs oxlint over the project                      |

Typical flow:

```bash
npm run lint
npm run build
npm run preview
```

## React Native and Flutter Implementation Considerations

### React Native

The app is already built from components, so a React Native port is mostly a matter of swapping DOM elements for native ones while keeping the same logic and data flow.

- **Project setup**: Scaffold with `npx create-expo-app` (Expo) or the React Native CLI, using the TypeScript template. You can reuse the `Parcel` and `ParcelStatus` types from `src/data.ts` as they are.
- **Shared logic**: Pull the search and status-filtering code out of `App.tsx` into a small `useParcelFilters` hook. That keeps it framework-agnostic and easy to unit test, and the stat counts stay the same.
- **Components**:
  - `StatCard` becomes a `View` with two `Text` children.
  - `ParcelFilters` uses `TextInput` for search and a `Picker`, segmented control, or custom modal list for status instead of the HTML `<select>`.
  - `ParcelTable` gets replaced by a `FlatList` (or `SectionList`). Each parcel renders as a `Pressable`/card with the tracking number, recipient, destination, status badge, estimated delivery, and last update. `FlatList` handles scrolling and virtualization for bigger datasets.
  - `StatusBadge` maps each status to a color pair with a lookup object, just like the web version.
  - `EmptyState` becomes a centered `View` with a message and a "Clear filters" `Button`.
- **Layout**: Use `SafeAreaView`, a `ScrollView` for the page, and `flexDirection`/`gap` styles instead of CSS classes. Use `useWindowDimensions` for responsive behavior, like switching between cards and two-column rows.
- **Data**: Keep the local `parcels` array for now. When you're ready to go live, swap it for a `fetch` call in a `useEffect` or React Query, hitting the same API the web app would use.
- **Navigation (optional)**: Add `@react-navigation/native` with a stack navigator so tapping a parcel opens a detail screen.

### Flutter

A Flutter port means rebuilding the UI in Dart widgets, but the structure and state model can stay the same.

- **Project setup**: Run `flutter create parcel_tracker` and keep the Android/iOS platform folders. Define `Parcel` and `ParcelStatus` as a Dart model (an enhanced `enum` works well for status) with a `fromJson` factory for when a real API shows up.
- **State management**: Use a `StatefulWidget` with `setState` for the filter query and selected status, which mirrors the React `useState` calls. If the app grows, move filtering into a `ChangeNotifier`/Provider or Riverpod provider.
- **Widgets**:
  - `StatCard` becomes a `Card` with two `Text` widgets.
  - `ParcelFilters` uses a `TextField` with an `InputDecoration` search icon and a `DropdownButton<ParcelStatus?>` (with an "All" option).
  - `ParcelTable` gets replaced by a `ListView.builder` (or a `CustomScrollView` with `SliverList`) that renders a card or tile per parcel. A `ListTile` or custom `Row`/`Column` handles the fields.
  - `StatusBadge` becomes a `Container` with a rounded `BoxDecoration` and a color picked by a `switch` on the status.
  - `EmptyState` becomes a centered `Column` with text and an `ElevatedButton` to clear filters.
- **Layout**: Wrap the page in a `Scaffold` with an `AppBar` (brand and date) and use `SafeArea`, `Padding`, and `MediaQuery`/`LayoutBuilder` for responsive spacing.
- **Data**: Keep the in-memory list at first. Later, fetch from an API with the `http` package inside a `FutureBuilder` or a state-managed repository.

## Testing Considerations

- **Devices and screen sizes**: Test on small phones, large phones, and tablets, in both portrait and landscape. Check that the parcel list scrolls, cards reflow, and text doesn't overflow or get clipped.
- **Platform differences**: Run on both Android and iOS. Check safe-area insets (notches, home indicators), native date formatting (`toLocaleDateString` on web vs. `intl`/`DateTime` on mobile), and platform-specific fonts.
- **Keyboard and input**: Make sure the search field works with the on-screen keyboard, that the keyboard doesn't hide results, and that it dismisses on scroll or submit. Try copy/paste and autocorrect in the search box too.
- **Touch targets and gestures**: Keep buttons and filter controls at a comfortable tap size (around 44×44 pt), make sure scrolling is smooth, and give visible press feedback. Don't rely on hover states.
- **Empty and edge states**: Test with no results, cleared filters, a single parcel, and a long list (add some mock data) to check `FlatList`/`ListView` virtualization.
- **Accessibility**: Turn on TalkBack (Android) and VoiceOver (iOS) to confirm labels, roles, and reading order. Keep enough color contrast on the status badges.
- **Performance**: Watch for dropped frames while scrolling and unnecessary re-renders in React Native (memoize the list rows). Profile with Flipper/React DevTools or Flutter DevTools.
- **Automation**: Add unit/component tests for the filtering logic, and use Detox (React Native) or Flutter's `integration_test`/`flutter test` for end-to-end flows like searching and filtering. Test on emulators/simulators and at least one real device.
- **Network conditions**: Once the app talks to a backend, simulate slow or offline networks to check the loading and error states.

## AI Tool Disclosure

Parts of this project and its documentation were developed with the help of AI coding tools (an AI assistant within the editor). AI assisted with scaffolding components, writing styling, drafting this README, and generating implementation and testing guidance. All AI-generated code and text were reviewed, tested, and adjusted by the author, who takes responsibility for the final result. No proprietary or confidential data was shared with the tools, and the parcel records are fictitious.

## Data and Limitations

- **Sample data only**: Parcel records live in `src/data.ts` and are fictitious. They're there to show the UI and interactions, not real shipments.
- **No backend or persistence**: The app doesn't call an API or save anything. Refreshing the page resets all state, and there's no authentication, tracking updates, or live carrier integration.
- **No real-time updates**: Estimated delivery dates and latest-update text are static. Nothing polls or subscribes to carrier events.
- **Client-side filtering**: Search and status filters run in the browser over the in-memory list, so behavior with very large datasets hasn't been tested.
- **Not production-ready**: Before real use, add a data source, loading/error states, validation, and the accessibility and testing work described above.
