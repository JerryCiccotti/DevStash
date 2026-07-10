# DevStash — Project Overview

> One fast, searchable, AI-enhanced hub for all your dev knowledge & resources.

---

## 1. Problem

Developers keep their essentials scattered across too many tools:

| Scattered Today | Should Live In |
|---|---|
| Code snippets | VS Code / Notion |
| AI prompts | Chat history |
| Context files | Buried in random projects |
| Useful links | Browser bookmarks |
| Docs | Random folders |
| Commands | `.txt` files |
| Project templates | GitHub Gists |
| Terminal commands | Bash history |

This fragmentation causes constant context switching, lost knowledge, and inconsistent workflows. **DevStash** consolidates all of it into a single, fast, searchable, AI-enhanced hub.

---

## 2. Target Users

| Persona | Core Need |
|---|---|
| **Everyday Developer** | Fast capture/retrieval of snippets, prompts, commands, links |
| **AI-First Developer** | Save prompts, contexts, workflows, system messages |
| **Content Creator / Educator** | Store code blocks, explanations, course notes |
| **Full-Stack Builder** | Collect patterns, boilerplates, API examples |

---

## 3. Feature Set

### A. Items & Item Types

Items are the atomic unit of DevStash. Every item has a **type**, which determines how its content is stored and rendered.

**System types** (fixed, cannot be edited or deleted by users):

| Type | Content Kind |
|---|---|
| `snippet` | text |
| `prompt` | text |
| `note` | text |
| `command` | text |
| `link` | url |
| `file` *(Pro)* | file |
| `image` *(Pro)* | file |

- Users can later create **custom types** (post-MVP, see Monetization).
- Type content falls into 3 kinds: `text`, `url`, or `file`.
- Items are designed to be created/accessed quickly via a slide-out **drawer**, not a full page navigation.

### B. Collections

- Users organize items into **collections**.
- A collection can hold items of **any type** (mixed).
- Items can belong to **multiple collections** simultaneously (many-to-many) — e.g. a React snippet could live in both "React Patterns" and "Interview Prep".

Example collections:
- *React Patterns* (snippets, notes)
- *Context Files* (files)
- *Python Snippets* (snippets)

### C. Search

Full search across:
- Content
- Tags
- Titles
- Types

### D. Authentication

- Email/password
- GitHub OAuth
- (via NextAuth v5)

### E. Core Product Features

- Favorite items & collections
- Pin items to top
- "Recently used" view
- Import code from a file
- Markdown editor for text-based types
- File upload for `file` / `image` types
- Export data (multiple formats)
- Dark mode (default)
- Add/remove an item to/from multiple collections
- View which collections an item belongs to

### F. AI Features (Pro only)

- AI auto-tag suggestions
- AI summaries
- AI "Explain This Code"
- AI prompt optimizer

---

## 4. Data Model

> Rough draft — subject to change during implementation.

### Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ ITEM : owns
    USER ||--o{ COLLECTION : owns
    USER ||--o{ ITEMTYPE : "creates (custom types)"
    USER ||--o{ TAG : creates

    ITEM }o--o{ COLLECTION : "via ItemCollection"
    ITEM }o--|| ITEMTYPE : "has type"
    ITEM }o--o{ TAG : "tagged with"

    USER {
        string id PK
        string email
        boolean isPro
        string stripeCustomerId
        string stripeSubscriptionId
    }

    ITEM {
        string id PK
        string userId FK
        string itemTypeId FK
        string title
        string contentType "text | file"
        text content "nullable if file"
        string fileUrl "nullable if text"
        string fileName
        int fileSize
        string url "for link type"
        string description
        boolean isFavorite
        boolean isPinned
        string language "optional, for code"
        datetime createdAt
        datetime updatedAt
    }

    ITEMTYPE {
        string id PK
        string userId FK "null for system types"
        string name
        string icon
        string color
        boolean isSystem
    }

    COLLECTION {
        string id PK
        string userId FK
        string name
        string description
        boolean isFavorite
        string defaultTypeId FK
        datetime createdAt
        datetime updatedAt
    }

    ITEMCOLLECTION {
        string itemId FK
        string collectionId FK
        datetime addedAt
    }

    TAG {
        string id PK
        string userId FK
        string name
    }
```

### Draft Prisma Schema

```prisma
// schema.prisma
// NOTE: Draft only. Do not run `prisma db push`.
// All schema changes must go through migrations
// (`prisma migrate dev` locally, `prisma migrate deploy` in prod).

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL") // Neon
}

model User {
  id                   String   @id @default(cuid())
  email                String   @unique
  isPro                Boolean  @default(false)
  stripeCustomerId     String?
  stripeSubscriptionId String?

  items       Item[]
  collections Collection[]
  itemTypes   ItemType[]   // custom types only
  tags        Tag[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Item {
  id          String   @id @default(cuid())
  title       String
  contentType String   // "text" | "file"
  content     String?  @db.Text
  fileUrl     String?
  fileName    String?
  fileSize    Int?
  url         String?
  description String?
  isFavorite  Boolean  @default(false)
  isPinned    Boolean  @default(false)
  language    String?  // optional, for code snippets

  userId String
  user   User   @relation(fields: [userId], references: [id])

  itemTypeId String
  itemType   ItemType @relation(fields: [itemTypeId], references: [id])

  collections ItemCollection[]
  tags        ItemTag[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([userId])
  @@index([itemTypeId])
}

model ItemType {
  id       String  @id @default(cuid())
  name     String
  icon     String
  color    String
  isSystem Boolean @default(false)

  userId String? // null for system types
  user   User?   @relation(fields: [userId], references: [id])

  items                  Item[]
  defaultForCollections  Collection[]

  @@unique([userId, name])
}

model Collection {
  id          String  @id @default(cuid())
  name        String
  description String?
  isFavorite  Boolean @default(false)

  defaultTypeId String?
  defaultType   ItemType? @relation(fields: [defaultTypeId], references: [id])

  userId String
  user   User   @relation(fields: [userId], references: [id])

  items ItemCollection[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([userId])
}

model ItemCollection {
  itemId       String
  collectionId String
  addedAt      DateTime @default(now())

  item       Item       @relation(fields: [itemId], references: [id], onDelete: Cascade)
  collection Collection @relation(fields: [collectionId], references: [id], onDelete: Cascade)

  @@id([itemId, collectionId])
}

model Tag {
  id     String @id @default(cuid())
  name   String
  userId String
  user   User   @relation(fields: [userId], references: [id])

  items ItemTag[]

  @@unique([userId, name])
}

model ItemTag {
  itemId String
  tagId  String

  item Item @relation(fields: [itemId], references: [id], onDelete: Cascade)
  tag  Tag  @relation(fields: [tagId], references: [id], onDelete: Cascade)

  @@id([itemId, tagId])
}
```

**Open questions / gaps in the original draft — flagged for decision:**
1. `Tag` had no relation to `Item` specified — added an `ItemTag` join table above (many-to-many), consistent with how `ItemCollection` works.
2. NextAuth v5 will require its own `Account`, `Session`, and `VerificationToken` models alongside `User` — not shown above, but standard boilerplate from the NextAuth Prisma adapter.
3. `ItemType.userId` nullable for system types works, but consider a `@@unique([userId, name])` conflict risk if two users both want a custom type named the same as a system type — currently fine since system types have `userId = null`.

---

## 5. Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 / React 19 (SSR pages, dynamic components) |
| API | Next.js API routes (items, file uploads, AI calls) |
| Language | TypeScript |
| Database | Neon (PostgreSQL) |
| ORM | Prisma 7 (migrations only — never `db push`) |
| Caching | Redis (maybe / stretch) |
| File Storage | Cloudflare R2 |
| Auth | NextAuth v5 (Email/password + GitHub OAuth) |
| AI | OpenAI `gpt-5-nano` |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Repo structure | Single codebase/repo |

> ⚠️ **Migration policy:** Never use `prisma db push` or manually alter the database schema. All changes go through Prisma Migrate — run in dev first, then applied to prod.

### High-Level Architecture

```mermaid
flowchart LR
    Client["Next.js App (React 19, SSR)"] -->|API routes| API["Next.js API Routes"]
    API --> DB[(Neon PostgreSQL via Prisma)]
    API --> R2[(Cloudflare R2 - files/images)]
    API --> AI["OpenAI gpt-5-nano"]
    API --> Auth["NextAuth v5"]
    Auth --> DB
    Client -.->|optional| Redis[(Redis cache - stretch)]
```

---

## 6. Monetization — Freemium

| | Free | Pro — $8/mo or $72/yr |
|---|---|---|
| Items | 50 total | Unlimited |
| Collections | 3 | Unlimited |
| System types | All except file/image | All, incl. file/image |
| Custom types | — | Coming later |
| File & image uploads | ❌ | ✅ |
| Search | Basic | Basic |
| AI auto-tagging | ❌ | ✅ |
| AI code explanation | ❌ | ✅ |
| AI prompt optimizer | ❌ | ✅ |
| Export (JSON/ZIP) | ❌ | ✅ |
| Support | Standard | Priority |

> **Dev-mode note:** During development, all users get full access to every feature regardless of tier. Build the `isPro` gating logic now so it's ready to flip on later.

---

## 7. UI/UX

### Design Direction
- Modern, minimal, developer-focused
- Dark mode by default; light mode optional
- Clean typography, generous whitespace
- Subtle borders and shadows
- Inspiration: **Notion**, **Linear**, **Raycast**
- Syntax highlighting on all code blocks

### Layout
- **Sidebar** (collapsible): item types with quick links (Snippets, Commands, etc.), latest collections
- **Main area**: grid of collection cards, color-coded by the dominant item type they contain (background color); items within a collection show as color-coded cards (border = type color)
- **Item detail**: opens in a quick-access drawer, not a separate page

### Responsive Behavior
- Desktop-first, mobile-usable
- Sidebar collapses into a drawer on mobile

### Micro-interactions
- Smooth transitions
- Hover states on cards
- Toast notifications for actions
- Loading skeletons

### Type Colors & Icons (lucide-react)

| Type | Color | Hex | Icon |
|---|---|---|---|
| Snippet | 🔵 Blue | `#3b82f6` | `Code` |
| Prompt | 🟣 Purple | `#8b5cf6` | `Sparkles` |
| Command | 🟠 Orange | `#f97316` | `Terminal` |
| Note | 🟡 Yellow | `#fde047` | `StickyNote` |
| File | ⚪ Gray | `#6b7280` | `File` |
| Image | 🩷 Pink | `#ec4899` | `Image` |
| Link | 🟢 Emerald | `#10b981` | `Link` |

---

## 8. Open Items / Next Steps

- [ ] Finalize NextAuth v5 Prisma adapter models (`Account`, `Session`, `VerificationToken`)
- [ ] Decide on Redis (in or out of MVP scope)
- [ ] Define export format spec (JSON schema / ZIP structure)
- [ ] Define custom item type UX (post-MVP)
- [ ] Confirm Stripe integration flow for Pro upgrade/downgrade
- [ ] Define file size/type limits for `file`/`image` uploads to R2
