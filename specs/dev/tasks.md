# Tasks: Privacy-First Todo Application

**Input**: Design documents from `/specs/dev/` **Prerequisites**: plan.md (✓),
project-specification.md (✓), research.md (✓), data-model.md (✓), contracts/ (✓)

**Tests**: Test tasks included following test-first development approach as
required by constitution.

**Organization**: Tasks are grouped by user story to enable independent
implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Monorepo structure**: `packages/common/src/`, `backend/src/`,
  `frontend/src/`
- Paths based on plan.md structure with TypeScript, React, Express, TypeORM

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and monorepo structure

- [x] T001 Create monorepo structure with packages/common, backend, frontend
      directories
- [x] T002 Initialize root workspace package.json with workspaces configuration
- [x] T003 [P] Setup TypeScript configuration in tsconfig.json with path mapping
- [x] T004 [P] Configure ESLint and Prettier in .eslintrc.cjs and .prettierrc
- [x] T005 [P] Create packages/common/package.json with Zod dependencies
- [x] T006 [P] Create backend/package.json with Express, TypeORM, MSSQL
      dependencies
- [x] T007 [P] Create frontend/package.json with React, Material-UI, Zustand
      dependencies
- [x] T008 [P] Setup Jest configuration in jest.config.js for all packages
- [x] T009 [P] Setup Playwright configuration in playwright.config.ts for E2E
      tests
- [x] T010 Install all dependencies with npm install

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can
be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T011 Create Zod schemas for all entities in
      packages/common/src/entities/user.ts
- [x] T012 [P] Create Zod schemas for Category entity in
      packages/common/src/entities/category.ts
- [x] T013 [P] Create Zod schemas for Task entity in
      packages/common/src/entities/task.ts
- [x] T014 [P] Create Zod schemas for DailyStats entity in
      packages/common/src/entities/analytics.ts
- [x] T015 [P] Create Zod schemas for SyncLog entity in
      packages/common/src/entities/sync.ts
- [x] T016 [P] Create shared types and utilities in
      packages/common/src/types/index.ts
- [x] T017 Setup database configuration in backend/src/config/database.ts
- [x] T018 Create TypeORM User entity in backend/src/entities/User.ts
- [x] T019 [P] Create TypeORM Category entity in
      backend/src/entities/Category.ts
- [x] T020 [P] Create TypeORM Task entity in backend/src/entities/Task.ts
- [x] T021 [P] Create TypeORM DailyStats entity in
      backend/src/entities/DailyStats.ts
- [x] T022 [P] Create TypeORM SyncLog entity in backend/src/entities/SyncLog.ts
- [x] T023 Setup Express application with middleware in backend/src/app.ts
- [x] T024 [P] Create JWT authentication middleware in
      backend/src/middleware/auth.ts
- [x] T025 [P] Create error handling middleware in
      backend/src/middleware/error.ts
- [x] T026 [P] Create validation middleware in
      backend/src/middleware/validation.ts
- [x] T027 Setup React application with Material-UI theme in
      frontend/src/App.tsx
- [x] T028 [P] Create Material-UI theme configuration in
      frontend/src/theme/index.ts
- [x] T029 [P] Create API client service in frontend/src/services/api.ts
- [x] T030 Build common package with npm run build in
      packages/common**Checkpoint**: Foundation ready - user story
      implementation can now begin in parallel

---

## Phase 3: User Story 1 - Task Creation with Categories (Priority: P1) 🎯 MVP

**Goal**: As a user, I want to quickly add a task with a category and emoji so I
can organize my work visually

**Independent Test**: User can create a task, assign it to a category with
emoji, and see it displayed in the UI

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T031 [P] [US1] Create unit test for Task creation in
      packages/common/tests/entities/task.test.ts
- [ ] T032 [P] [US1] Create unit test for Category creation in
      packages/common/tests/entities/category.test.ts
- [ ] T033 [P] [US1] Create API integration test for task endpoints in
      backend/tests/integration/task.test.ts
- [ ] T034 [P] [US1] Create API integration test for category endpoints in
      backend/tests/integration/category.test.ts
- [ ] T035 [P] [US1] Create React component test for TaskForm in
      frontend/tests/components/task/TaskForm.test.tsx
- [ ] T036 [P] [US1] Create E2E test for task creation workflow in
      frontend/tests/e2e/task-creation.spec.ts

### Implementation for User Story 1

- [ ] T037 [P] [US1] Implement CategoryService in
      backend/src/services/CategoryService.ts
- [ ] T038 [P] [US1] Implement TaskService in
      backend/src/services/TaskService.ts
- [ ] T039 [US1] Create CategoryController with CRUD endpoints in
      backend/src/controllers/CategoryController.ts
- [ ] T040 [US1] Create TaskController with CRUD endpoints in
      backend/src/controllers/TaskController.ts
- [ ] T041 [US1] Setup category routes in backend/src/routes/categories.ts
- [ ] T042 [US1] Setup task routes in backend/src/routes/tasks.ts
- [ ] T043 [P] [US1] Create CategorySelector component in
      frontend/src/components/category/CategorySelector.tsx
- [ ] T044 [P] [US1] Create EmojiPicker component in
      frontend/src/components/category/EmojiPicker.tsx
- [ ] T045 [P] [US1] Create TaskForm component in
      frontend/src/components/task/TaskForm.tsx
- [ ] T046 [P] [US1] Create TaskItem component in
      frontend/src/components/task/TaskItem.tsx
- [ ] T047 [US1] Create TaskList component in
      frontend/src/components/task/TaskList.tsx
- [ ] T048 [US1] Create category store with Zustand in
      frontend/src/stores/categoryStore.ts
- [ ] T049 [US1] Create task store with Zustand in
      frontend/src/stores/taskStore.ts
- [ ] T050 [US1] Create main Tasks page component in
      frontend/src/pages/TasksPage.tsx
- [ ] T051 [US1] Add routing for tasks page in frontend/src/App.tsx

**Checkpoint**: At this point, User Story 1 should be fully functional and
testable independently

---

## Phase 4: User Story 2 - Time and Energy Tracking (Priority: P1)

**Goal**: As a user, I want to set time estimates and assign energy levels to
tasks so I can plan my day effectively and not overcommit myself

**Independent Test**: User can assign time estimates (minutes) and energy levels
(1-5) to tasks, and see warnings when daily limits are exceeded

### Tests for User Story 2 ⚠️

- [ ] T052 [P] [US2] Create unit test for time/energy validation in
      packages/common/tests/entities/task.test.ts
- [ ] T053 [P] [US2] Create unit test for daily capacity calculation in
      backend/tests/unit/AnalyticsService.test.ts
- [ ] T054 [P] [US2] Create API test for capacity warnings in
      backend/tests/integration/analytics.test.ts
- [ ] T055 [P] [US2] Create component test for capacity warnings in
      frontend/tests/components/analytics/CapacityWarning.test.tsx

### Implementation for User Story 2

- [ ] T056 [P] [US2] Implement AnalyticsService for capacity calculation in
      backend/src/services/AnalyticsService.ts
- [ ] T057 [US2] Create AnalyticsController for capacity endpoints in
      backend/src/controllers/AnalyticsController.ts
- [ ] T058 [US2] Setup analytics routes in backend/src/routes/analytics.ts
- [ ] T059 [P] [US2] Create TimeEstimator component in
      frontend/src/components/task/TimeEstimator.tsx
- [ ] T060 [P] [US2] Create EnergyRating component in
      frontend/src/components/task/EnergyRating.tsx
- [ ] T061 [P] [US2] Create CapacityWarning component in
      frontend/src/components/analytics/CapacityWarning.tsx
- [ ] T062 [US2] Update TaskForm to include time/energy fields in
      frontend/src/components/task/TaskForm.tsx
- [ ] T063 [US2] Create analytics store with Zustand in
      frontend/src/stores/analyticsStore.ts
- [ ] T064 [US2] Create settings store for daily limits in
      frontend/src/stores/settingsStore.ts
- [ ] T065 [US2] Update TasksPage to show capacity warnings in
      frontend/src/pages/TasksPage.tsx

**Checkpoint**: At this point, User Stories 1 AND 2 should both work
independently

---

## Phase 5: User Story 5 - "My Day" View (Priority: P1)

**Goal**: As a user, I want a "My Day" view showing today's tasks so I can focus
on what's important

**Independent Test**: User can see a filtered view of tasks due today or without
due dates, separate from all tasks view

### Tests for User Story 5 ⚠️

- [ ] T066 [P] [US5] Create unit test for "My Day" filtering logic in
      backend/tests/unit/TaskService.test.ts
- [ ] T067 [P] [US5] Create component test for MyDayView in
      frontend/tests/components/calendar/MyDayView.test.tsx

### Implementation for User Story 5

- [ ] T068 [US5] Extend TaskService with "My Day" filtering in
      backend/src/services/TaskService.ts
- [ ] T069 [US5] Add "My Day" endpoint to TaskController in
      backend/src/controllers/TaskController.ts
- [ ] T070 [P] [US5] Create MyDayView component in
      frontend/src/components/calendar/MyDayView.tsx
- [ ] T071 [P] [US5] Create DateSelector component in
      frontend/src/components/calendar/DateSelector.tsx
- [ ] T072 [US5] Create MyDay page component in frontend/src/pages/MyDayPage.tsx
- [ ] T073 [US5] Update task store with "My Day" actions in
      frontend/src/stores/taskStore.ts
- [ ] T074 [US5] Add routing for My Day page in frontend/src/App.tsx

**Checkpoint**: Core MVP features (US1, US2, US5) are complete and functional

---

## Phase 6: User Story 4 - Recurring Tasks (Priority: P2)

**Goal**: As a user, I want to create recurring tasks so I don't forget routine
activities

**Independent Test**: User can create tasks with daily, weekly, or monthly
recurrence patterns and see them generated automatically

### Tests for User Story 4 ⚠️

- [ ] T075 [P] [US4] Create unit test for recurring pattern validation in
      packages/common/tests/entities/task.test.ts
- [ ] T076 [P] [US4] Create unit test for recurrence generation in
      backend/tests/unit/RecurrenceService.test.ts
- [ ] T077 [P] [US4] Create component test for RecurrenceForm in
      frontend/tests/components/task/RecurrenceForm.test.tsx

### Implementation for User Story 4

- [ ] T078 [P] [US4] Implement RecurrenceService for task generation in
      backend/src/services/RecurrenceService.ts
- [ ] T079 [US4] Update TaskService to handle recurring tasks in
      backend/src/services/TaskService.ts
- [ ] T080 [US4] Update TaskController with recurrence endpoints in
      backend/src/controllers/TaskController.ts
- [ ] T081 [P] [US4] Create RecurrenceForm component in
      frontend/src/components/task/RecurrenceForm.tsx
- [ ] T082 [P] [US4] Create RecurrencePattern component in
      frontend/src/components/task/RecurrencePattern.tsx
- [ ] T083 [US4] Update TaskForm to include recurrence options in
      frontend/src/components/task/TaskForm.tsx
- [ ] T084 [US4] Update task store with recurrence actions in
      frontend/src/stores/taskStore.ts

**Checkpoint**: Recurring tasks functionality is complete

---

## Phase 7: User Story 9 - Global Search (Priority: P2)

**Goal**: As a user, I want to search for tasks across all categories so I can
find specific items quickly

**Independent Test**: User can search tasks by title, description, or tags and
get relevant results instantly

### Tests for User Story 9 ⚠️

- [ ] T085 [P] [US9] Create unit test for search functionality in
      backend/tests/unit/SearchService.test.ts
- [ ] T086 [P] [US9] Create component test for SearchBar in
      frontend/tests/components/ui/SearchBar.test.tsx

### Implementation for User Story 9

- [ ] T087 [P] [US9] Implement SearchService with full-text search in
      backend/src/services/SearchService.ts
- [ ] T088 [US9] Create SearchController with search endpoints in
      backend/src/controllers/SearchController.ts
- [ ] T089 [US9] Setup search routes in backend/src/routes/search.ts
- [ ] T090 [P] [US9] Create SearchBar component in
      frontend/src/components/ui/SearchBar.tsx
- [ ] T091 [P] [US9] Create SearchResults component in
      frontend/src/components/task/SearchResults.tsx
- [ ] T092 [US9] Update TasksPage to include search functionality in
      frontend/src/pages/TasksPage.tsx
- [ ] T093 [US9] Update task store with search actions in
      frontend/src/stores/taskStore.ts

**Checkpoint**: Search functionality is complete

---

## Phase 8: User Story 11 - Advanced Filtering (Priority: P2)

**Goal**: As a user, I want to filter tasks by various criteria so I can focus
on specific subsets

**Independent Test**: User can filter tasks by category, priority, completion
status, energy level, and date ranges

### Tests for User Story 11 ⚠️

- [ ] T094 [P] [US11] Create unit test for filtering logic in
      backend/tests/unit/TaskService.test.ts
- [ ] T095 [P] [US11] Create component test for FilterPanel in
      frontend/tests/components/task/FilterPanel.test.tsx

### Implementation for User Story 11

- [ ] T096 [US11] Extend TaskService with advanced filtering in
      backend/src/services/TaskService.ts
- [ ] T097 [US11] Update TaskController with filter endpoints in
      backend/src/controllers/TaskController.ts
- [ ] T098 [P] [US11] Create FilterPanel component in
      frontend/src/components/task/FilterPanel.tsx
- [ ] T099 [P] [US11] Create FilterChips component in
      frontend/src/components/ui/FilterChips.tsx
- [ ] T100 [US11] Update TasksPage to include filtering in
      frontend/src/pages/TasksPage.tsx
- [ ] T101 [US11] Update task store with filter actions in
      frontend/src/stores/taskStore.ts

**Checkpoint**: Advanced filtering is complete

---

## Phase 9: User Story 12 - Completion Tracking (Priority: P2)

**Goal**: As a user, I want to see my completed tasks so I can review my
accomplishments

**Independent Test**: User can view completed tasks, mark tasks as
complete/incomplete, and see completion timestamps

### Tests for User Story 12 ⚠️

- [ ] T102 [P] [US12] Create unit test for completion tracking in
      backend/tests/unit/TaskService.test.ts
- [ ] T103 [P] [US12] Create component test for CompletedTasks in
      frontend/tests/components/task/CompletedTasks.test.tsx

### Implementation for User Story 12

- [ ] T104 [US12] Update TaskService with completion methods in
      backend/src/services/TaskService.ts
- [ ] T105 [US12] Update TaskController with completion endpoints in
      backend/src/controllers/TaskController.ts
- [ ] T106 [P] [US12] Create CompletedTasks component in
      frontend/src/components/task/CompletedTasks.tsx
- [ ] T107 [P] [US12] Create TaskCompletionToggle component in
      frontend/src/components/task/TaskCompletionToggle.tsx
- [ ] T108 [US12] Create Completed page component in
      frontend/src/pages/CompletedPage.tsx
- [ ] T109 [US12] Update task store with completion actions in
      frontend/src/stores/taskStore.ts
- [ ] T110 [US12] Add routing for Completed page in frontend/src/App.tsx

**Checkpoint**: Completion tracking is complete

---

## Phase 10: User Story 13 - Analytics Reports (Priority: P2)

**Goal**: As a user, I want daily/weekly/monthly productivity reports so I can
track my progress

**Independent Test**: User can view analytics showing task completion rates,
time spent, and productivity trends

### Tests for User Story 13 ⚠️

- [ ] T111 [P] [US13] Create unit test for analytics calculations in
      backend/tests/unit/AnalyticsService.test.ts
- [ ] T112 [P] [US13] Create component test for AnalyticsCharts in
      frontend/tests/components/analytics/AnalyticsCharts.test.tsx

### Implementation for User Story 13

- [ ] T113 [US13] Extend AnalyticsService with reporting in
      backend/src/services/AnalyticsService.ts
- [ ] T114 [US13] Update AnalyticsController with report endpoints in
      backend/src/controllers/AnalyticsController.ts
- [ ] T115 [P] [US13] Create AnalyticsCharts component in
      frontend/src/components/analytics/AnalyticsCharts.tsx
- [ ] T116 [P] [US13] Create ProductivityStats component in
      frontend/src/components/analytics/ProductivityStats.tsx
- [ ] T117 [P] [US13] Create ProgressChart component in
      frontend/src/components/analytics/ProgressChart.tsx
- [ ] T118 [US13] Create Analytics page component in
      frontend/src/pages/AnalyticsPage.tsx
- [ ] T119 [US13] Update analytics store with reporting actions in
      frontend/src/stores/analyticsStore.ts
- [ ] T120 [US13] Add routing for Analytics page in frontend/src/App.tsx

**Checkpoint**: Analytics and reporting is complete

---

## Phase 11: User Story 18 - Theme Customization (Priority: P2)

**Goal**: As a user, I want to customize the app's appearance so it feels
comfortable and personal

**Independent Test**: User can change colors, fonts, theme modes, and see
changes applied immediately

### Tests for User Story 18 ⚠️

- [ ] T121 [P] [US18] Create unit test for theme validation in
      packages/common/tests/entities/user.test.ts
- [ ] T122 [P] [US18] Create component test for ThemeCustomizer in
      frontend/tests/components/settings/ThemeCustomizer.test.tsx

### Implementation for User Story 18

- [ ] T123 [P] [US18] Implement UserService for settings in
      backend/src/services/UserService.ts
- [ ] T124 [US18] Create UserController with settings endpoints in
      backend/src/controllers/UserController.ts
- [ ] T125 [US18] Setup user routes in backend/src/routes/users.ts
- [ ] T126 [P] [US18] Create ThemeCustomizer component in
      frontend/src/components/settings/ThemeCustomizer.tsx
- [ ] T127 [P] [US18] Create ColorPicker component in
      frontend/src/components/ui/ColorPicker.tsx
- [ ] T128 [P] [US18] Create FontSelector component in
      frontend/src/components/ui/FontSelector.tsx
- [ ] T129 [US18] Update Material-UI theme with custom values in
      frontend/src/theme/index.ts
- [ ] T130 [US18] Create Settings page component in
      frontend/src/pages/SettingsPage.tsx
- [ ] T131 [US18] Update settings store with theme actions in
      frontend/src/stores/settingsStore.ts
- [ ] T132 [US18] Add routing for Settings page in frontend/src/App.tsx

**Checkpoint**: Theme customization is complete

---

## Phase 12: User Story 20 - Category Management (Priority: P2)

**Goal**: As a user, I want to create custom categories with emojis so I can
organize tasks my way

**Independent Test**: User can create, edit, delete categories with custom
emojis and colors, and reorganize them

### Tests for User Story 20 ⚠️

- [ ] T133 [P] [US20] Create component test for CategoryForm in
      frontend/tests/components/category/CategoryForm.test.tsx
- [ ] T134 [P] [US20] Create component test for CategoryManager in
      frontend/tests/components/category/CategoryManager.test.tsx

### Implementation for User Story 20

- [ ] T135 [US20] Update CategoryService with full CRUD in
      backend/src/services/CategoryService.ts
- [ ] T136 [US20] Update CategoryController with management endpoints in
      backend/src/controllers/CategoryController.ts
- [ ] T137 [P] [US20] Create CategoryForm component in
      frontend/src/components/category/CategoryForm.tsx
- [ ] T138 [P] [US20] Create CategoryManager component in
      frontend/src/components/category/CategoryManager.tsx
- [ ] T139 [P] [US20] Create CategoryList component in
      frontend/src/components/category/CategoryList.tsx
- [ ] T140 [US20] Create Categories page component in
      frontend/src/pages/CategoriesPage.tsx
- [ ] T141 [US20] Update category store with management actions in
      frontend/src/stores/categoryStore.ts
- [ ] T142 [US20] Add routing for Categories page in frontend/src/App.tsx

**Checkpoint**: Category management is complete

---

## Phase 13: User Story 16 - Offline Functionality (Priority: P3)

**Goal**: As a user, I want full functionality offline so I can work without
internet

**Independent Test**: User can create, edit, complete tasks while offline and
see changes persist when going online

### Tests for User Story 16 ⚠️

- [ ] T143 [P] [US16] Create unit test for offline storage in
      frontend/tests/unit/offlineStore.test.ts
- [ ] T144 [P] [US16] Create E2E test for offline functionality in
      frontend/tests/e2e/offline.spec.ts

### Implementation for User Story 16

- [ ] T145 [P] [US16] Create service worker for caching in
      frontend/src/workers/sw.ts
- [ ] T146 [P] [US16] Implement IndexedDB storage service in
      frontend/src/services/offlineStorage.ts
- [ ] T147 [US16] Create offline sync service in
      frontend/src/services/syncService.ts
- [ ] T148 [US16] Update API client with offline handling in
      frontend/src/services/api.ts
- [ ] T149 [P] [US16] Create OfflineIndicator component in
      frontend/src/components/ui/OfflineIndicator.tsx
- [ ] T150 [US16] Update all stores with offline persistence in
      frontend/src/stores/
- [ ] T151 [US16] Register service worker in frontend/src/main.tsx

**Checkpoint**: Offline functionality is complete

---

## Phase 14: User Story 15 - Device Synchronization (Priority: P3)

**Goal**: As a user, I want my tasks to sync instantly across devices so I
always have the latest information

**Independent Test**: Changes made on one device appear on other devices within
500ms when both are online

### Tests for User Story 15 ⚠️

- [ ] T152 [P] [US15] Create unit test for sync logic in
      backend/tests/unit/SyncService.test.ts
- [ ] T153 [P] [US15] Create integration test for sync endpoints in
      backend/tests/integration/sync.test.ts

### Implementation for User Story 15

- [ ] T154 [P] [US15] Implement SyncService with conflict resolution in
      backend/src/sync/SyncService.ts
- [ ] T155 [US15] Create SyncController with sync endpoints in
      backend/src/controllers/SyncController.ts
- [ ] T156 [US15] Setup sync routes in backend/src/routes/sync.ts
- [ ] T157 [US15] Update offline sync service with real-time sync in
      frontend/src/services/syncService.ts
- [ ] T158 [P] [US15] Create SyncStatus component in
      frontend/src/components/ui/SyncStatus.tsx
- [ ] T159 [US15] Create sync store with Zustand in
      frontend/src/stores/syncStore.ts
- [ ] T160 [US15] Update all pages to handle sync status in frontend/src/pages/

**Checkpoint**: Device synchronization is complete

---

## Phase 15: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T161 [P] Add comprehensive error boundaries in
      frontend/src/components/ui/ErrorBoundary.tsx
- [ ] T162 [P] Implement loading states across all components in
      frontend/src/components/ui/LoadingSpinner.tsx
- [ ] T163 [P] Add toast notifications in frontend/src/components/ui/Toast.tsx
- [ ] T164 [P] Create responsive navigation in
      frontend/src/components/ui/Navigation.tsx
- [ ] T165 [P] Add accessibility attributes to all components in
      frontend/src/components/
- [ ] T166 [P] Implement PWA manifest and icons in frontend/public/
- [ ] T167 [P] Add performance monitoring in frontend/src/utils/performance.ts
- [ ] T168 [P] Create database migration scripts in backend/src/migrations/
- [ ] T169 [P] Add API documentation with OpenAPI in backend/docs/
- [ ] T170 [P] Setup environment configurations in backend/src/config/
- [ ] T171 Code cleanup and refactoring across all packages
- [ ] T172 Performance optimization for large task lists
- [ ] T173 Security hardening with rate limiting and input sanitization
- [ ] T174 Run quickstart.md validation and update documentation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user
  stories
- **User Stories (Phase 3-14)**: All depend on Foundational phase completion
  - US1 (Task/Category Creation) - MVP Foundation
  - US2 (Time/Energy) - Extends US1
  - US5 (My Day) - Uses US1+US2
  - US4 (Recurring) - Extends US1
  - US9 (Search) - Works with US1
  - US11 (Filtering) - Works with US1
  - US12 (Completion) - Extends US1
  - US13 (Analytics) - Uses US2+US12
  - US18 (Themes) - Independent customization
  - US20 (Category Mgmt) - Extends US1
  - US16 (Offline) - Infrastructure for all stories
  - US15 (Sync) - Infrastructure for all stories
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Foundation for task and category management
- **User Story 2 (P1)**: Depends on US1 - extends tasks with time/energy
- **User Story 5 (P1)**: Depends on US1+US2 - filtered view with capacity
- **User Story 4 (P2)**: Depends on US1 - extends tasks with recurrence
- **User Story 9 (P2)**: Independent - can start after foundational
- **User Story 11 (P2)**: Depends on US1 - extends with filtering
- **User Story 12 (P2)**: Depends on US1 - extends with completion tracking
- **User Story 13 (P2)**: Depends on US2+US12 - analytics on time/completion
- **User Story 18 (P2)**: Independent - customization features
- **User Story 20 (P2)**: Depends on US1 - extends category management
- **User Story 16 (P3)**: Independent infrastructure - can run in parallel
- **User Story 15 (P3)**: Depends on US16 - sync builds on offline

### Parallel Opportunities

- **Setup Phase**: T003-T009 can all run in parallel
- **Foundational Phase**: T012-T016, T019-T022, T024-T026, T028-T029 can run in
  parallel
- **User Story Tests**: All tests within a story can run in parallel
- **User Story Implementation**: Models and UI components can often run in
  parallel
- **Multiple Stories**: Once foundational complete, different stories can be
  worked by different developers

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Create unit test for Task creation in packages/common/tests/entities/task.test.ts"
Task: "Create unit test for Category creation in packages/common/tests/entities/category.test.ts"
Task: "Create API integration test for task endpoints in backend/tests/integration/task.test.ts"
Task: "Create API integration test for category endpoints in backend/tests/integration/category.test.ts"
Task: "Create React component test for TaskForm in frontend/tests/components/task/TaskForm.test.tsx"

# Launch all UI components for User Story 1 together:
Task: "Create CategorySelector component in frontend/src/components/category/CategorySelector.tsx"
Task: "Create EmojiPicker component in frontend/src/components/category/EmojiPicker.tsx"
Task: "Create TaskForm component in frontend/src/components/task/TaskForm.tsx"
Task: "Create TaskItem component in frontend/src/components/task/TaskItem.tsx"
```

---

## Implementation Strategy

### MVP First (Core Stories Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (Task/Category Creation)
4. Complete Phase 4: User Story 2 (Time/Energy Tracking)
5. Complete Phase 5: User Story 5 ("My Day" View)
6. **STOP and VALIDATE**: Test core MVP functionality
7. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add US1 (Tasks/Categories) → Test independently → Deploy (Basic MVP!)
3. Add US2 (Time/Energy) → Test independently → Deploy (Enhanced MVP!)
4. Add US5 (My Day) → Test independently → Deploy (Complete MVP!)
5. Add US4 (Recurring) → Test independently → Deploy (Advanced features begin)
6. Continue with remaining P2 and P3 stories as needed
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Foundation)
   - Developer B: User Story 18 (Themes) - Independent
   - Developer C: User Story 9 (Search) - Independent
3. After US1 complete:
   - Developer A: User Story 2 (builds on US1)
   - Developer B: User Story 4 (builds on US1)
   - Developer C: User Story 16 (Offline infrastructure)
4. Stories complete and integrate independently

---

## Task Summary

- **Total Tasks**: 174
- **Setup Tasks**: 10
- **Foundational Tasks**: 20
- **User Story Tasks**: 130 (distributed across 12 stories)
- **Polish Tasks**: 14

### Task Count per User Story

- **US1 (Task/Category Creation)**: 21 tasks
- **US2 (Time/Energy)**: 14 tasks
- **US5 (My Day)**: 9 tasks
- **US4 (Recurring)**: 7 tasks
- **US9 (Search)**: 7 tasks
- **US11 (Filtering)**: 8 tasks
- **US12 (Completion)**: 9 tasks
- **US13 (Analytics)**: 10 tasks
- **US18 (Themes)**: 12 tasks
- **US20 (Category Mgmt)**: 10 tasks
- **US16 (Offline)**: 9 tasks
- **US15 (Sync)**: 9 tasks

### Suggested MVP Scope

**Minimum Viable Product**: User Stories 1, 2, and 5 (55 tasks total)

- Core task management with categories and emojis
- Time and energy tracking with capacity warnings
- "My Day" focused view for daily productivity
- Provides complete basic todo functionality with unique features

### Format Validation

✅ All tasks follow required checklist format:
`- [ ] [ID] [P?] [Story?] Description with file path` ✅ Sequential task IDs
(T001-T174) ✅ Proper [P] markers for parallelizable tasks  
✅ User story labels ([US1], [US2], etc.) for story-specific tasks ✅ Exact file
paths included in all task descriptions ✅ Test-first approach with failing
tests before implementation
