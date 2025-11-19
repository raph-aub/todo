# Quickstart Guide: Privacy-First Todo Application

**Date**: 2025-11-18  
**Context**: Development setup and implementation guide

## Prerequisites

- **Node.js**: Version 18+ with npm
- **Microsoft SQL Server**: Local or Docker instance
- **Git**: For version control
- **VS Code**: Recommended IDE with extensions

### Required VS Code Extensions

- TypeScript and JavaScript Language Features
- ESLint
- Prettier
- Material Icon Theme
- Thunder Client (for API testing)

## Project Setup

### 1. Initialize Monorepo Structure

```bash
# Create project directories
mkdir -p packages/common/src/{entities,types,utils,constants}
mkdir -p packages/common/tests
mkdir -p backend/src/{entities,services,controllers,middleware,config,sync}
mkdir -p backend/tests/{unit,integration,fixtures}
mkdir -p frontend/src/{components/{ui,task,category,calendar,analytics,settings},pages,hooks,services,stores,theme,utils,workers}
mkdir -p frontend/tests/{components,integration,e2e,utils}
mkdir -p frontend/public

# Initialize package.json files
cd packages/common && npm init -y
cd ../../backend && npm init -y
cd ../frontend && npm init -y
cd .. && npm init -y # Root workspace
```

### 2. Install Dependencies

**Root workspace (package.json)**:

```json
{
  "name": "privacy-todo-monorepo",
  "private": true,
  "workspaces": ["packages/*", "backend", "frontend"],
  "scripts": {
    "dev": "concurrently \"npm run dev:backend\" \"npm run dev:frontend\"",
    "dev:backend": "cd backend && npm run dev",
    "dev:frontend": "cd frontend && npm run dev",
    "test": "npm run test:common && npm run test:backend && npm run test:frontend",
    "test:common": "cd packages/common && npm test",
    "test:backend": "cd backend && npm test",
    "test:frontend": "cd frontend && npm test",
    "build": "npm run build:common && npm run build:backend && npm run build:frontend",
    "build:common": "cd packages/common && npm run build",
    "build:backend": "cd backend && npm run build",
    "build:frontend": "cd frontend && npm run build"
  },
  "devDependencies": {
    "@typescript-eslint/eslint-plugin": "^6.14.0",
    "@typescript-eslint/parser": "^6.14.0",
    "concurrently": "^8.2.2",
    "eslint": "^8.55.0",
    "prettier": "^3.1.0",
    "typescript": "^5.2.2"
  }
}
```

**Common package (packages/common/package.json)**:

```json
{
  "name": "@privacy-todo/common",
  "version": "1.0.0",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch",
    "test": "jest",
    "test:watch": "jest --watch"
  },
  "dependencies": {
    "zod": "^3.22.4"
  },
  "devDependencies": {
    "@types/node": "^20.10.5",
    "jest": "^29.7.0",
    "typescript": "^5.2.2"
  }
}
```

**Backend (backend/package.json)**:

```json
{
  "name": "@privacy-todo/backend",
  "version": "1.0.0",
  "main": "dist/app.js",
  "scripts": {
    "dev": "nodemon src/app.ts",
    "build": "tsc",
    "start": "node dist/app.js",
    "test": "jest",
    "test:watch": "jest --watch",
    "migrate": "typeorm migration:run",
    "migrate:revert": "typeorm migration:revert",
    "migrate:generate": "typeorm migration:generate"
  },
  "dependencies": {
    "@privacy-todo/common": "*",
    "express": "^4.18.2",
    "typeorm": "^0.3.17",
    "mssql": "^10.0.1",
    "jsonwebtoken": "^9.0.2",
    "bcrypt": "^5.1.1",
    "cors": "^2.8.5",
    "helmet": "^7.1.0",
    "compression": "^1.7.4",
    "express-rate-limit": "^7.1.5"
  },
  "devDependencies": {
    "@types/express": "^4.17.21",
    "@types/jsonwebtoken": "^9.0.5",
    "@types/bcrypt": "^5.0.2",
    "@types/cors": "^2.8.17",
    "@types/compression": "^1.7.5",
    "@types/node": "^20.10.5",
    "nodemon": "^3.0.2",
    "ts-node": "^10.9.2",
    "jest": "^29.7.0",
    "supertest": "^6.3.3",
    "@types/supertest": "^6.0.2",
    "typescript": "^5.2.2"
  }
}
```

**Frontend (frontend/package.json)**:

```json
{
  "name": "@privacy-todo/frontend",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "@privacy-todo/common": "*",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@mui/material": "^5.14.20",
    "@mui/icons-material": "^5.14.19",
    "@emotion/react": "^11.11.1",
    "@emotion/styled": "^11.11.0",
    "react-router-dom": "^6.20.1",
    "zustand": "^4.4.7",
    "@tanstack/react-query": "^5.8.4",
    "date-fns": "^2.30.0",
    "react-hook-form": "^7.48.2",
    "@hookform/resolvers": "^3.3.2"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.0",
    "vite": "^5.0.8",
    "typescript": "^5.2.2",
    "jest": "^29.7.0",
    "jest-environment-jsdom": "^29.7.0",
    "@testing-library/react": "^14.1.2",
    "@testing-library/jest-dom": "^6.1.5",
    "@testing-library/user-event": "^14.5.1",
    "playwright": "^1.40.1",
    "@playwright/test": "^1.40.1"
  }
}
```

### 3. Database Setup

**Create SQL Server Database**:

```sql
-- Create database
CREATE DATABASE PrivacyTodoApp;
USE PrivacyTodoApp;

-- Create basic tables (TypeORM will handle migrations)
-- This is just for initial setup verification
```

**TypeORM Configuration (backend/src/config/database.ts)**:

```typescript
import { DataSource } from "typeorm";
import { User } from "../entities/User";
import { Category } from "../entities/Category";
import { Task } from "../entities/Task";
import { DailyStats } from "../entities/DailyStats";
import { SyncLog } from "../entities/SyncLog";

export const AppDataSource = new DataSource({
  type: "mssql",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "1433"),
  username: process.env.DB_USERNAME || "sa",
  password: process.env.DB_PASSWORD || "YourPassword123",
  database: process.env.DB_DATABASE || "PrivacyTodoApp",
  synchronize: process.env.NODE_ENV === "development",
  logging: process.env.NODE_ENV === "development",
  entities: [User, Category, Task, DailyStats, SyncLog],
  migrations: ["src/migrations/*.ts"],
  subscribers: ["src/subscribers/*.ts"],
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
});
```

### 4. Core Configuration Files

**TypeScript Config (tsconfig.json)**:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "baseUrl": ".",
    "paths": {
      "@common/*": ["../packages/common/src/*"]
    }
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

**Environment Variables (.env)**:

```bash
# Database
DB_HOST=localhost
DB_PORT=1433
DB_USERNAME=sa
DB_PASSWORD=YourPassword123
DB_DATABASE=PrivacyTodoApp

# API
PORT=3000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# CORS
FRONTEND_URL=http://localhost:5173
```

## Development Workflow

### 1. Start Development Servers

```bash
# Install all dependencies
npm install

# Start both backend and frontend
npm run dev

# Or start individually
npm run dev:backend  # Starts on http://localhost:3000
npm run dev:frontend # Starts on http://localhost:5173
```

### 2. Create Your First Entity

**Common Package (packages/common/src/entities/task.ts)**:

```typescript
import { z } from "zod";

export const TaskSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  categoryId: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  estimatedMinutes: z.number().int().min(1).max(1440).optional(),
  energyLevel: z.number().int().min(1).max(5).default(3),
  dueDate: z.date().optional(),
  isCompleted: z.boolean().default(false),
  completedAt: z.date().optional(),
  isRecurring: z.boolean().default(false),
  tags: z.array(z.string().max(30)).default([]),
  createdAt: z.date(),
  updatedAt: z.date(),
  syncStatus: z.enum(["synced", "pending", "conflict"]).default("pending"),
  version: z.number().int().min(1).default(1),
});

export type Task = z.infer<typeof TaskSchema>;

export const CreateTaskSchema = TaskSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  syncStatus: true,
  version: true,
});

export type CreateTask = z.infer<typeof CreateTaskSchema>;
```

### 3. Implement TypeORM Entity

**Backend (backend/src/entities/Task.ts)**:

```typescript
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { User } from "./User";
import { Category } from "./Category";

@Entity()
export class Task {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("uuid")
  userId: string;

  @Column("uuid")
  categoryId: string;

  @Column({ length: 200 })
  title: string;

  @Column({ type: "text", nullable: true })
  description?: string;

  @Column({ type: "varchar", length: 10, default: "medium" })
  priority: "low" | "medium" | "high";

  @Column({ type: "int", nullable: true })
  estimatedMinutes?: number;

  @Column({ type: "int", default: 3 })
  energyLevel: number;

  @Column({ type: "datetime2", nullable: true })
  dueDate?: Date;

  @Column({ type: "bit", default: false })
  isCompleted: boolean;

  @Column({ type: "datetime2", nullable: true })
  completedAt?: Date;

  @Column({ type: "bit", default: false })
  isRecurring: boolean;

  @Column({ type: "nvarchar", length: "max", nullable: true })
  tags: string; // JSON string array

  @CreateDateColumn({ type: "datetime2" })
  createdAt: Date;

  @UpdateDateColumn({ type: "datetime2" })
  updatedAt: Date;

  @Column({ type: "varchar", length: 10, default: "pending" })
  syncStatus: "synced" | "pending" | "conflict";

  @Column({ type: "int", default: 1 })
  version: number;

  @ManyToOne(() => User, (user) => user.tasks)
  user: User;

  @ManyToOne(() => Category, (category) => category.tasks)
  category: Category;
}
```

### 4. Create API Endpoint

**Backend (backend/src/controllers/TaskController.ts)**:

```typescript
import { Request, Response } from "express";
import { AppDataSource } from "../config/database";
import { Task } from "../entities/Task";
import { TaskSchema, CreateTaskSchema } from "@privacy-todo/common";

export class TaskController {
  private taskRepository = AppDataSource.getRepository(Task);

  async getTasks(req: Request, res: Response) {
    try {
      const userId = req.user.id;
      const tasks = await this.taskRepository.find({
        where: { userId },
        relations: ["category"],
        order: { createdAt: "DESC" },
      });

      res.json({ tasks });
    } catch (error) {
      res.status(500).json({ error: "Failed to retrieve tasks" });
    }
  }

  async createTask(req: Request, res: Response) {
    try {
      const userId = req.user.id;
      const validatedData = CreateTaskSchema.parse(req.body);

      const task = this.taskRepository.create({
        ...validatedData,
        userId,
        tags: JSON.stringify(validatedData.tags || []),
      });

      const savedTask = await this.taskRepository.save(task);
      res.status(201).json(savedTask);
    } catch (error) {
      if (error.name === "ZodError") {
        return res
          .status(400)
          .json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create task" });
    }
  }
}
```

### 5. Create React Component

**Frontend (frontend/src/components/task/TaskForm.tsx)**:

```typescript
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreateTaskSchema, CreateTask } from "@privacy-todo/common";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Rating,
  Box,
  Typography,
} from "@mui/material";

interface TaskFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (task: CreateTask) => void;
  categories: Array<{ id: string; name: string; emoji: string }>;
}

export function TaskForm({
  open,
  onClose,
  onSubmit,
  categories,
}: TaskFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<CreateTask>({
    resolver: zodResolver(CreateTaskSchema),
    defaultValues: {
      priority: "medium",
      energyLevel: 3,
      tags: [],
    },
  });

  const energyLevel = watch("energyLevel");

  const handleFormSubmit = (data: CreateTask) => {
    onSubmit(data);
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <DialogTitle>Create New Task</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
            <TextField
              {...register("title")}
              label="Task Title"
              variant="outlined"
              fullWidth
              error={!!errors.title}
              helperText={errors.title?.message}
            />

            <TextField
              {...register("description")}
              label="Description"
              variant="outlined"
              fullWidth
              multiline
              rows={3}
              error={!!errors.description}
              helperText={errors.description?.message}
            />

            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select {...register("categoryId")} label="Category">
                {categories.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.emoji} {category.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Priority</InputLabel>
              <Select {...register("priority")} label="Priority">
                <MenuItem value="low">Low</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="high">High</MenuItem>
              </Select>
            </FormControl>

            <TextField
              {...register("estimatedMinutes", { valueAsNumber: true })}
              label="Estimated Minutes"
              type="number"
              variant="outlined"
              fullWidth
              error={!!errors.estimatedMinutes}
              helperText={errors.estimatedMinutes?.message}
            />

            <Box>
              <Typography component="legend">Energy Level</Typography>
              <Rating
                value={energyLevel}
                onChange={(_, value) => setValue("energyLevel", value || 3)}
                max={5}
                size="large"
              />
            </Box>

            <TextField
              {...register("dueDate")}
              label="Due Date"
              type="datetime-local"
              variant="outlined"
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            Create Task
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
```

### 6. Set Up Testing

**Run Tests**:

```bash
# Run all tests
npm test

# Run specific package tests
npm run test:common
npm run test:backend
npm run test:frontend

# Watch mode for development
npm run test:watch
```

**Example Test (packages/common/tests/entities.test.ts)**:

```typescript
import { TaskSchema, CreateTaskSchema } from "../src/entities/task";

describe("Task Schema Validation", () => {
  it("should validate a complete task", () => {
    const validTask = {
      id: "123e4567-e89b-12d3-a456-426614174000",
      userId: "123e4567-e89b-12d3-a456-426614174001",
      categoryId: "123e4567-e89b-12d3-a456-426614174002",
      title: "Complete project",
      priority: "high",
      energyLevel: 4,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    expect(() => TaskSchema.parse(validTask)).not.toThrow();
  });

  it("should reject invalid energy level", () => {
    const invalidTask = {
      energyLevel: 6, // Invalid: max is 5
    };

    expect(() => CreateTaskSchema.parse(invalidTask)).toThrow();
  });
});
```

## Next Steps

1. **Implement remaining entities** (User, Category, DailyStats, SyncLog)
2. **Create authentication middleware** for JWT token validation
3. **Build React components** for task list, categories, and analytics
4. **Add offline storage** with IndexedDB and service worker
5. **Implement sync logic** between frontend and backend
6. **Set up CI/CD pipeline** with GitHub Actions
7. **Add comprehensive testing** for all features

## Useful Commands

```bash
# Database operations
npm run migrate              # Run migrations
npm run migrate:generate     # Generate new migration

# Development
npm run dev                  # Start all services
npm run build               # Build all packages
npm run test                # Run all tests

# Code quality
npm run lint                # Check code style
npm run lint:fix            # Fix code style issues
npm run type-check          # TypeScript type checking
```

This quickstart guide provides a solid foundation for implementing the privacy-first todo application with the specified technology stack.
