# Data Model: Privacy-First Todo Application

**Date**: 2025-11-18  
**Context**: Entity design for React + Node.js + MSSQL todo application

## Core Entities

### User Entity

```typescript
// Zod schema
export const UserSchema = z.object({
  id: z.string().uuid(),
  deviceId: z.string().uuid(),
  username: z.string().min(1).max(50).optional(),
  email: z.string().email().optional(),
  settings: z.object({
    theme: z.enum(["light", "dark", "custom"]),
    maxDailyHours: z.number().min(1).max(24).default(8),
    maxDailyEnergy: z.number().min(1).max(50).default(20),
    defaultCategoryId: z.string().uuid().optional(),
    notificationsEnabled: z.boolean().default(true),
    syncEnabled: z.boolean().default(false),
    language: z.string().default("en"),
    customTheme: z
      .object({
        primaryColor: z.string().regex(/^#[0-9A-F]{6}$/i),
        backgroundColor: z.string().regex(/^#[0-9A-F]{6}$/i),
        textColor: z.string().regex(/^#[0-9A-F]{6}$/i),
        fontFamily: z.string(),
        fontSize: z.enum(["small", "medium", "large"]),
        backgroundImage: z.string().url().optional(),
      })
      .optional(),
  }),
  createdAt: z.date(),
  updatedAt: z.date(),
  lastSyncAt: z.date().optional(),
});

export type User = z.infer<typeof UserSchema>;
```

**Business Rules**:

- Each device has its own user record for local-first operation
- Email and username optional for privacy-first approach
- Settings embedded to avoid additional table joins
- Custom theme validation ensures valid color formats

### Category Entity

```typescript
export const CategorySchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  name: z.string().min(1).max(50),
  emoji: z.string().regex(/^\p{Emoji}$/u), // Unicode emoji validation
  color: z.string().regex(/^#[0-9A-F]{6}$/i),
  isDefault: z.boolean().default(false),
  sortOrder: z.number().int().min(0),
  createdAt: z.date(),
  updatedAt: z.date(),
  syncStatus: z.enum(["synced", "pending", "conflict"]).default("pending"),
  version: z.number().int().min(1).default(1),
});

export type Category = z.infer<typeof CategorySchema>;
```

**Business Rules**:

- One default category per user (enforced by application logic)
- Sort order determines display sequence
- Emoji field validated to ensure single emoji character
- Version field for optimistic concurrency control

**Relationships**:

- Many categories belong to one user
- One category has many tasks

### Task Entity

```typescript
export const RecurringPatternSchema = z.object({
  type: z.enum(["daily", "weekly", "monthly", "custom"]),
  interval: z.number().int().min(1), // Every N days/weeks/months
  daysOfWeek: z.array(z.number().int().min(0).max(6)).optional(), // 0=Sunday, 6=Saturday
  dayOfMonth: z.number().int().min(1).max(31).optional(),
  endDate: z.date().optional(),
});

export const TaskSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  categoryId: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  estimatedMinutes: z.number().int().min(1).max(1440).optional(), // Max 24 hours
  energyLevel: z.number().int().min(1).max(5).default(3),
  dueDate: z.date().optional(),
  isCompleted: z.boolean().default(false),
  completedAt: z.date().optional(),
  isRecurring: z.boolean().default(false),
  recurringPattern: RecurringPatternSchema.optional(),
  tags: z.array(z.string().max(30)).default([]),
  position: z.number().optional(), // For manual sorting
  createdAt: z.date(),
  updatedAt: z.date(),
  syncStatus: z.enum(["synced", "pending", "conflict"]).default("pending"),
  version: z.number().int().min(1).default(1),
});

export type Task = z.infer<typeof TaskSchema>;
export type RecurringPattern = z.infer<typeof RecurringPatternSchema>;
```

**Business Rules**:

- Title is required, description optional
- Energy level 1-5 scale (1=low energy, 5=high energy)
- Estimated minutes capped at 24 hours
- Recurring pattern only valid when isRecurring=true
- Tags array limited to prevent performance issues
- Completed tasks must have completedAt timestamp

**Validation Rules**:

- When isCompleted=true, completedAt must be set
- When isRecurring=true, recurringPattern must be provided
- daysOfWeek only valid for weekly recurring patterns
- dayOfMonth only valid for monthly recurring patterns

**Relationships**:

- Many tasks belong to one user
- Many tasks belong to one category

### Analytics Entity

```typescript
export const DailyStatsSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  date: z.date(),
  totalTasks: z.number().int().min(0),
  completedTasks: z.number().int().min(0),
  totalEstimatedMinutes: z.number().int().min(0),
  totalEnergyPoints: z.number().int().min(0),
  actualMinutesSpent: z.number().int().min(0).optional(),
  categoriesUsed: z.array(z.string().uuid()),
  averageCompletionTime: z.number().optional(), // In hours
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type DailyStats = z.infer<typeof DailyStatsSchema>;
```

**Business Rules**:

- One record per user per date
- Stats calculated from task completion data
- categoriesUsed tracks which categories had activity
- actualMinutesSpent optional (requires manual time tracking)

### Sync Metadata Entity

```typescript
export const SyncLogSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  deviceId: z.string().uuid(),
  entityType: z.enum(["task", "category", "user", "analytics"]),
  entityId: z.string().uuid(),
  action: z.enum(["create", "update", "delete"]),
  changes: z.record(z.any()), // JSON field storing what changed
  timestamp: z.date(),
  syncedAt: z.date().optional(),
  conflictResolution: z
    .enum(["local_wins", "remote_wins", "manual"])
    .optional(),
});

export type SyncLog = z.infer<typeof SyncLogSchema>;
```

**Business Rules**:

- Tracks all changes for synchronization
- Changes field stores before/after values
- Conflict resolution tracks how conflicts were handled
- Used for incremental sync and audit trail

## Database Schema Design

### Indexes

```sql
-- User table
CREATE INDEX IX_User_DeviceId ON Users(DeviceId);

-- Category table
CREATE INDEX IX_Category_UserId ON Categories(UserId);
CREATE INDEX IX_Category_UserId_SortOrder ON Categories(UserId, SortOrder);
CREATE INDEX IX_Category_UserId_IsDefault ON Categories(UserId, IsDefault);

-- Task table
CREATE INDEX IX_Task_UserId ON Tasks(UserId);
CREATE INDEX IX_Task_CategoryId ON Tasks(CategoryId);
CREATE INDEX IX_Task_UserId_DueDate ON Tasks(UserId, DueDate);
CREATE INDEX IX_Task_UserId_IsCompleted ON Tasks(UserId, IsCompleted);
CREATE INDEX IX_Task_UserId_Priority ON Tasks(UserId, Priority);
CREATE INDEX IX_Task_UpdatedAt ON Tasks(UpdatedAt); -- For sync queries

-- Analytics table
CREATE INDEX IX_DailyStats_UserId_Date ON DailyStats(UserId, Date);

-- Sync log table
CREATE INDEX IX_SyncLog_UserId_Timestamp ON SyncLog(UserId, Timestamp);
CREATE INDEX IX_SyncLog_DeviceId ON SyncLog(DeviceId);
```

### Constraints

```sql
-- Ensure only one default category per user
CREATE UNIQUE INDEX IX_Category_UserId_DefaultCategory
ON Categories(UserId)
WHERE IsDefault = 1;

-- Ensure unique daily stats per user
ALTER TABLE DailyStats
ADD CONSTRAINT UK_DailyStats_UserId_Date
UNIQUE(UserId, Date);

-- Foreign key constraints
ALTER TABLE Categories
ADD CONSTRAINT FK_Categories_Users
FOREIGN KEY (UserId) REFERENCES Users(Id);

ALTER TABLE Tasks
ADD CONSTRAINT FK_Tasks_Users
FOREIGN KEY (UserId) REFERENCES Users(Id);

ALTER TABLE Tasks
ADD CONSTRAINT FK_Tasks_Categories
FOREIGN KEY (CategoryId) REFERENCES Categories(Id);

ALTER TABLE DailyStats
ADD CONSTRAINT FK_DailyStats_Users
FOREIGN KEY (UserId) REFERENCES Users(Id);

ALTER TABLE SyncLog
ADD CONSTRAINT FK_SyncLog_Users
FOREIGN KEY (UserId) REFERENCES Users(Id);
```

## State Transitions

### Task Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Created
    Created --> InProgress: User starts task
    Created --> Completed: Mark complete
    InProgress --> Completed: Mark complete
    InProgress --> Created: Pause/reset
    Completed --> Created: Mark incomplete
    Created --> Deleted: User deletes
    InProgress --> Deleted: User deletes
    Completed --> Deleted: User deletes (after archive period)
```

### Sync Status Transitions

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Synced: Successful sync
    Pending --> Conflict: Sync conflict detected
    Conflict --> Synced: Conflict resolved
    Synced --> Pending: Local changes made
```

## Validation Examples

### Task Validation

```typescript
// Valid task creation
const newTask = TaskSchema.parse({
  id: crypto.randomUUID(),
  userId: "user-123",
  categoryId: "cat-456",
  title: "Complete project proposal",
  priority: "high",
  estimatedMinutes: 120,
  energyLevel: 4,
  dueDate: new Date("2025-11-20"),
  tags: ["work", "important"],
  createdAt: new Date(),
  updatedAt: new Date(),
});

// Invalid task - will throw validation error
try {
  TaskSchema.parse({
    title: "", // Empty title not allowed
    energyLevel: 6, // Max is 5
    estimatedMinutes: 2000, // Max is 1440 (24 hours)
  });
} catch (error) {
  // Handle validation errors
}
```

### Category Validation

```typescript
// Valid category with emoji validation
const newCategory = CategorySchema.parse({
  id: crypto.randomUUID(),
  userId: "user-123",
  name: "Work Tasks",
  emoji: "💼", // Valid emoji
  color: "#3B82F6", // Valid hex color
  sortOrder: 0,
  createdAt: new Date(),
  updatedAt: new Date(),
});
```

This data model provides a robust foundation for the privacy-first todo application, ensuring data integrity while supporting all required features including offline sync, analytics, and customization.
