# Technical Architecture - Todo Application

## System Overview

The todo application follows a **privacy-first, offline-first architecture** with optional cloud synchronization. The system is designed as a Progressive Web App (PWA) with a potential companion sync service.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Client Devices                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │   Desktop   │  │   Tablet    │  │   Mobile    │       │
│  │    (PWA)    │  │    (PWA)    │  │    (PWA)    │       │
│  └─────────────┘  └─────────────┘  └─────────────┘       │
│         │                │                │               │
│         └────────────────┼────────────────┘               │
│                          │                                │
└──────────────────────────┼────────────────────────────────┘
                           │
┌──────────────────────────┼────────────────────────────────┐
│              Optional Sync Service (Cloud)                │
│                          │                                │
│  ┌─────────────────────────────────────────────────────┐  │
│  │            Sync API (Express.js)                   │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │  │
│  │  │    Auth     │  │    Sync     │  │  Conflict   │ │  │
│  │  │  Service    │  │   Engine    │  │ Resolution  │ │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘ │  │
│  └─────────────────────────────────────────────────────┘  │
│                          │                                │
│  ┌─────────────────────────────────────────────────────┐  │
│  │          Database (PostgreSQL/SQLite)              │  │
│  └─────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

## Client Architecture

### Technology Stack

#### Frontend Framework
- **React 18**: Component-based UI with concurrent features
- **TypeScript**: Type safety and better developer experience
- **Vite**: Fast build tool with HMR and optimized production builds

#### PWA Components
- **Service Worker**: Offline functionality and caching
- **Web App Manifest**: Native app-like experience
- **IndexedDB**: Client-side database for offline storage

#### State Management
- **Zustand**: Lightweight state management with TypeScript support
- **React Query**: Server state management and caching (for sync)

#### Styling & UI
- **Styled Components**: CSS-in-JS with theming support
- **Framer Motion**: Smooth animations and transitions
- **React Hook Form**: Form handling with validation

#### Storage & Database
- **Dexie.js**: IndexedDB wrapper with TypeScript support
- **idb-keyval**: Simple key-value store for settings

### Component Architecture

```
src/
├── components/
│   ├── ui/                     # Reusable UI components
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Modal/
│   │   ├── Card/
│   │   └── Theme/
│   ├── task/                   # Task-specific components
│   │   ├── TaskItem/
│   │   ├── TaskForm/
│   │   ├── TaskList/
│   │   └── TaskSearch/
│   ├── category/               # Category management
│   │   ├── CategorySelector/
│   │   ├── CategoryForm/
│   │   └── EmojiPicker/
│   ├── calendar/               # Calendar and scheduling
│   │   ├── CalendarView/
│   │   ├── DatePicker/
│   │   └── MyDayView/
│   ├── analytics/              # Progress and analytics
│   │   ├── ProgressChart/
│   │   ├── CompletionStats/
│   │   └── TimeTracking/
│   └── settings/               # App settings and customization
│       ├── ThemeCustomizer/
│       ├── SyncSettings/
│       └── ExportImport/
├── hooks/                      # Custom React hooks
├── services/                   # Business logic and data access
├── stores/                     # Zustand stores
├── types/                      # TypeScript definitions
├── utils/                      # Helper functions
└── workers/                    # Web Workers and Service Worker
```

### Data Layer Architecture

#### Database Schema (IndexedDB via Dexie)

```typescript
// Database Schema Definition
interface Task {
  id: string;                   // UUID v4
  title: string;
  description?: string;
  categoryId: string;
  priority: 'low' | 'medium' | 'high';
  estimatedMinutes?: number;
  energyLevel: 1 | 2 | 3 | 4 | 5;
  dueDate?: Date;
  isCompleted: boolean;
  completedAt?: Date;
  isRecurring: boolean;
  recurringPattern?: RecurringPattern;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  syncStatus: 'synced' | 'pending' | 'conflict';
  deviceId: string;
  version: number;              // For conflict resolution
}

interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
  isDefault: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
  syncStatus: 'synced' | 'pending' | 'conflict';
  version: number;
}

interface RecurringPattern {
  type: 'daily' | 'weekly' | 'monthly' | 'custom';
  interval: number;             // Every N days/weeks/months
  daysOfWeek?: number[];        // For weekly: [0,1,2,3,4,5,6]
  dayOfMonth?: number;          // For monthly: 1-31
  endDate?: Date;
}

interface UserSettings {
  id: 'settings';              // Singleton
  theme: 'light' | 'dark' | 'custom';
  customTheme?: CustomTheme;
  maxDailyHours: number;
  maxDailyEnergy: number;
  defaultCategory: string;
  notificationsEnabled: boolean;
  syncEnabled: boolean;
  language: string;
  updatedAt: Date;
}

interface CustomTheme {
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
  fontSize: 'small' | 'medium' | 'large';
  backgroundImage?: string;
}

interface SyncMetadata {
  lastSyncTimestamp: Date;
  deviceId: string;
  syncToken?: string;
}
```

#### Data Access Layer

```typescript
// Database Service (services/database.ts)
class DatabaseService {
  private db: TodoDatabase;

  // Task operations
  async createTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task>
  async updateTask(id: string, updates: Partial<Task>): Promise<Task>
  async deleteTask(id: string): Promise<void>
  async getTask(id: string): Promise<Task | null>
  async getTasks(filters?: TaskFilters): Promise<Task[]>
  
  // Category operations
  async createCategory(category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>): Promise<Category>
  async updateCategory(id: string, updates: Partial<Category>): Promise<Category>
  async deleteCategory(id: string): Promise<void>
  async getCategories(): Promise<Category[]>
  
  // Settings
  async getSettings(): Promise<UserSettings>
  async updateSettings(settings: Partial<UserSettings>): Promise<UserSettings>
  
  // Sync operations
  async getPendingChanges(): Promise<SyncItem[]>
  async markAsSynced(items: SyncItem[]): Promise<void>
  async resolveConflicts(resolutions: ConflictResolution[]): Promise<void>
}
```

### State Management

#### Zustand Stores

```typescript
// Task Store (stores/taskStore.ts)
interface TaskStore {
  // State
  tasks: Task[];
  categories: Category[];
  selectedDate: Date;
  filters: TaskFilters;
  searchQuery: string;
  
  // Actions
  createTask: (task: CreateTaskInput) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  completeTask: (id: string) => Promise<void>;
  setFilters: (filters: TaskFilters) => void;
  setSearchQuery: (query: string) => void;
  loadTasks: () => Promise<void>;
  
  // Computed
  filteredTasks: Task[];
  todaysTasks: Task[];
  overdueTasks: Task[];
  upcomingTasks: Task[];
}

// Settings Store (stores/settingsStore.ts)
interface SettingsStore {
  settings: UserSettings;
  updateSettings: (updates: Partial<UserSettings>) => Promise<void>;
  resetSettings: () => Promise<void>;
}

// Sync Store (stores/syncStore.ts)
interface SyncStore {
  isOnline: boolean;
  lastSyncTime: Date | null;
  pendingChanges: number;
  syncStatus: 'idle' | 'syncing' | 'error';
  
  syncNow: () => Promise<void>;
  enableAutoSync: () => void;
  disableAutoSync: () => void;
}
```

## Offline-First Strategy

### Service Worker Implementation

```typescript
// Service Worker Strategy
const CACHE_NAME = 'todo-app-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json'
];

// Cache-first for app shell
// Network-first for API calls (with fallback)
// Cache-only for offline pages

self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('/api/')) {
    // Network-first for API calls
    event.respondWith(networkFirst(event.request));
  } else {
    // Cache-first for static assets
    event.respondWith(cacheFirst(event.request));
  }
});
```

### Offline Functionality

1. **Full CRUD Operations**: All task operations work offline
2. **Search and Filtering**: Client-side search with full-text indexing
3. **Data Persistence**: IndexedDB ensures data survives browser restarts
4. **Sync Queue**: Changes are queued for sync when back online
5. **Conflict Resolution**: Last-write-wins with user intervention for complex conflicts

## Synchronization Architecture

### Sync Protocol

```typescript
interface SyncProtocol {
  // Client initiates sync
  requestSync(lastSyncTimestamp: Date, deviceId: string): Promise<SyncResponse>;
  
  // Server responds with changes
  interface SyncResponse {
    serverChanges: SyncItem[];
    conflicts: ConflictItem[];
    newSyncTimestamp: Date;
    syncToken: string;
  }
  
  // Client sends local changes
  pushChanges(changes: SyncItem[], syncToken: string): Promise<PushResponse>;
}

interface SyncItem {
  id: string;
  type: 'task' | 'category' | 'settings';
  action: 'create' | 'update' | 'delete';
  data: any;
  timestamp: Date;
  version: number;
  deviceId: string;
}
```

### Conflict Resolution Strategy

1. **Automatic Resolution**: 
   - Last-write-wins for simple changes
   - Merge non-conflicting properties
   
2. **Manual Resolution**:
   - Present conflicts to user
   - Allow choosing between versions
   - Support custom merge strategies

3. **Conflict Prevention**:
   - Optimistic locking with version numbers
   - Regular background syncs
   - Real-time sync for active users

## Performance Optimizations

### Client-Side Optimizations

1. **Code Splitting**: Lazy load non-critical features
2. **Virtual Scrolling**: Handle large task lists efficiently
3. **Memoization**: React.memo and useMemo for expensive operations
4. **Debounced Search**: Prevent excessive filtering operations
5. **Image Optimization**: Optimized emoji and icon assets

### Database Optimizations

1. **Indexing**: Strategic indexes for common queries
2. **Pagination**: Load tasks in chunks
3. **Compression**: Compress large text fields
4. **Cleanup**: Archive old completed tasks

### Network Optimizations

1. **Request Deduplication**: Prevent duplicate API calls
2. **Batch Operations**: Combine multiple changes in single request
3. **Compression**: Gzip/Brotli compression for API responses
4. **CDN**: Serve static assets from CDN

## Security Considerations

### Client-Side Security

1. **Data Encryption**: Optional encryption for sensitive tasks
2. **Input Validation**: Sanitize all user inputs
3. **CSP Headers**: Content Security Policy to prevent XSS
4. **Secure Storage**: Use encrypted storage for sync tokens

### Server-Side Security (Optional Sync Service)

1. **Authentication**: JWT tokens with device fingerprinting
2. **Rate Limiting**: Prevent abuse and DoS attacks
3. **Data Validation**: Server-side validation of all inputs
4. **Encryption**: Encrypt data at rest and in transit
5. **Audit Logging**: Log all data access and modifications

## Testing Strategy

### Unit Testing

```typescript
// Example test structure
describe('TaskService', () => {
  describe('createTask', () => {
    it('should create a task with valid data', async () => {
      // Test implementation
    });
    
    it('should assign correct energy and time estimates', async () => {
      // Test implementation
    });
    
    it('should handle recurring task creation', async () => {
      // Test implementation
    });
  });
});
```

### Integration Testing

1. **Database Operations**: Test CRUD operations end-to-end
2. **Sync Logic**: Test offline/online state transitions
3. **PWA Features**: Test service worker and offline functionality
4. **Cross-Device**: Test sync between multiple devices

### E2E Testing

1. **User Workflows**: Test complete user journeys
2. **Performance**: Test app performance under load
3. **Accessibility**: Test keyboard navigation and screen readers
4. **Cross-Platform**: Test on different devices and browsers

## Deployment Strategy

### Development Environment
- **Local Development**: Vite dev server with hot reload
- **Testing**: Jest + React Testing Library + Playwright
- **Linting**: ESLint + Prettier + TypeScript

### Production Deployment
- **Static Hosting**: Vercel/Netlify for PWA
- **CDN**: CloudFlare for global asset delivery
- **Monitoring**: Error tracking and performance monitoring
- **Analytics**: Privacy-focused analytics (if enabled by user)

This architecture provides a solid foundation for building a scalable, performant, and privacy-first todo application that meets all the specified requirements while maintaining high code quality and user experience standards.