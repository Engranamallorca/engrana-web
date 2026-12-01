import { vi } from "vitest";

// "server-only" lanza fuera de Next; en tests es un módulo vacío.
vi.mock("server-only", () => ({}));
