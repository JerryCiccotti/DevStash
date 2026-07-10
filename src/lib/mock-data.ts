// Single source of truth for dashboard mock data until a real database exists.

export type ContentKind = "text" | "url" | "file";

export type ItemType = {
  id: string;
  name: string;
  icon: string; // lucide-react icon name
  color: string; // hex
  contentKind: ContentKind;
  isSystem: boolean;
};

export type Item = {
  id: string;
  userId: string;
  itemTypeId: string;
  title: string;
  content: string | null;
  fileUrl: string | null;
  fileName: string | null;
  url: string | null;
  description: string | null;
  isFavorite: boolean;
  isPinned: boolean;
  language: string | null;
  collectionIds: string[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
};

export type Collection = {
  id: string;
  userId: string;
  name: string;
  description: string;
  isFavorite: boolean;
  defaultTypeId: string;
  createdAt: string;
  updatedAt: string;
};

export type User = {
  id: string;
  email: string;
  name: string;
  isPro: boolean;
};

export const currentUser: User = {
  id: "user_1",
  email: "jerryciccotti94@gmail.com",
  name: "Jerry Ciccotti",
  isPro: true,
};

export const itemTypes: ItemType[] = [
  { id: "type_snippet", name: "Snippet", icon: "Code", color: "#3b82f6", contentKind: "text", isSystem: true },
  { id: "type_prompt", name: "Prompt", icon: "Sparkles", color: "#8b5cf6", contentKind: "text", isSystem: true },
  { id: "type_command", name: "Command", icon: "Terminal", color: "#f97316", contentKind: "text", isSystem: true },
  { id: "type_note", name: "Note", icon: "StickyNote", color: "#fde047", contentKind: "text", isSystem: true },
  { id: "type_file", name: "File", icon: "File", color: "#6b7280", contentKind: "file", isSystem: true },
  { id: "type_image", name: "Image", icon: "Image", color: "#ec4899", contentKind: "file", isSystem: true },
  { id: "type_link", name: "Link", icon: "Link", color: "#10b981", contentKind: "url", isSystem: true },
];

export const collections: Collection[] = [
  {
    id: "col_react_patterns",
    userId: "user_1",
    name: "React Patterns",
    description: "Reusable React snippets and notes",
    isFavorite: true,
    defaultTypeId: "type_snippet",
    createdAt: "2026-06-01T10:00:00.000Z",
    updatedAt: "2026-07-01T10:00:00.000Z",
  },
  {
    id: "col_context_files",
    userId: "user_1",
    name: "Context Files",
    description: "Project context docs for AI tools",
    isFavorite: false,
    defaultTypeId: "type_file",
    createdAt: "2026-06-05T10:00:00.000Z",
    updatedAt: "2026-06-20T10:00:00.000Z",
  },
  {
    id: "col_python_snippets",
    userId: "user_1",
    name: "Python Snippets",
    description: "Handy Python one-liners and helpers",
    isFavorite: false,
    defaultTypeId: "type_snippet",
    createdAt: "2026-06-10T10:00:00.000Z",
    updatedAt: "2026-07-05T10:00:00.000Z",
  },
  {
    id: "col_interview_prep",
    userId: "user_1",
    name: "Interview Prep",
    description: "Algorithms, patterns, and talking points",
    isFavorite: true,
    defaultTypeId: "type_note",
    createdAt: "2026-06-15T10:00:00.000Z",
    updatedAt: "2026-07-08T10:00:00.000Z",
  },
];

export const items: Item[] = [
  {
    id: "item_1",
    userId: "user_1",
    itemTypeId: "type_snippet",
    title: "Debounce hook",
    content: "function useDebounce(value, delay) { /* ... */ }",
    fileUrl: null,
    fileName: null,
    url: null,
    description: "Custom React hook for debouncing a value",
    isFavorite: true,
    isPinned: true,
    language: "typescript",
    collectionIds: ["col_react_patterns", "col_interview_prep"],
    tags: ["react", "hooks"],
    createdAt: "2026-07-01T09:00:00.000Z",
    updatedAt: "2026-07-01T09:00:00.000Z",
  },
  {
    id: "item_2",
    userId: "user_1",
    itemTypeId: "type_prompt",
    title: "Code review prompt",
    content: "Review this code for bugs, security issues, and style problems.",
    fileUrl: null,
    fileName: null,
    url: null,
    description: "Go-to prompt for AI code reviews",
    isFavorite: false,
    isPinned: true,
    language: null,
    collectionIds: ["col_react_patterns"],
    tags: ["ai", "review"],
    createdAt: "2026-07-02T09:00:00.000Z",
    updatedAt: "2026-07-02T09:00:00.000Z",
  },
  {
    id: "item_3",
    userId: "user_1",
    itemTypeId: "type_command",
    title: "Prisma migration reset",
    content: "npx prisma migrate reset",
    fileUrl: null,
    fileName: null,
    url: null,
    description: "Resets the dev database and reapplies migrations",
    isFavorite: false,
    isPinned: false,
    language: "bash",
    collectionIds: ["col_python_snippets"],
    tags: ["prisma", "database"],
    createdAt: "2026-06-28T09:00:00.000Z",
    updatedAt: "2026-06-28T09:00:00.000Z",
  },
  {
    id: "item_4",
    userId: "user_1",
    itemTypeId: "type_note",
    title: "Binary search notes",
    content: "Remember: mid = low + (high - low) / 2 to avoid overflow.",
    fileUrl: null,
    fileName: null,
    url: null,
    description: "Quick refresher before interviews",
    isFavorite: false,
    isPinned: false,
    language: null,
    collectionIds: ["col_interview_prep"],
    tags: ["algorithms"],
    createdAt: "2026-06-20T09:00:00.000Z",
    updatedAt: "2026-06-20T09:00:00.000Z",
  },
  {
    id: "item_5",
    userId: "user_1",
    itemTypeId: "type_link",
    title: "Next.js App Router docs",
    content: null,
    fileUrl: null,
    fileName: null,
    url: "https://nextjs.org/docs/app",
    description: "Official App Router documentation",
    isFavorite: true,
    isPinned: false,
    language: null,
    collectionIds: ["col_react_patterns"],
    tags: ["docs", "nextjs"],
    createdAt: "2026-06-18T09:00:00.000Z",
    updatedAt: "2026-06-18T09:00:00.000Z",
  },
  {
    id: "item_6",
    userId: "user_1",
    itemTypeId: "type_file",
    title: "DevStash project overview",
    content: null,
    fileUrl: "/files/project-overview.md",
    fileName: "project-overview.md",
    url: null,
    description: "Context file describing the DevStash product",
    isFavorite: false,
    isPinned: false,
    language: null,
    collectionIds: ["col_context_files"],
    tags: ["context"],
    createdAt: "2026-06-06T09:00:00.000Z",
    updatedAt: "2026-06-06T09:00:00.000Z",
  },
];
