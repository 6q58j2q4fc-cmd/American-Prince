import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the database functions
vi.mock("./db", () => ({
  addSubscriber: vi.fn().mockResolvedValue({ success: true, message: "Subscribed successfully" }),
  saveContactMessage: vi.fn().mockResolvedValue({ success: true, message: "Message sent successfully" }),
}));

// Mock the notification function
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("subscribe.newsletter", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("successfully subscribes a valid email to the newsletter", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.subscribe.newsletter({
      email: "test@example.com",
    });

    expect(result.success).toBe(true);
    expect(result.message).toBe("Subscribed successfully");
  });

  it("rejects invalid email addresses", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.subscribe.newsletter({
        email: "invalid-email",
      })
    ).rejects.toThrow();
  });
});

describe("subscribe.bookNotify", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("successfully subscribes for book notifications", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.subscribe.bookNotify({
      email: "book-fan@example.com",
    });

    expect(result.success).toBe(true);
    expect(result.message).toBe("Subscribed successfully");
  });
});

describe("subscribe.filmNotify", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("successfully subscribes for film notifications", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.subscribe.filmNotify({
      email: "film-fan@example.com",
    });

    expect(result.success).toBe(true);
    expect(result.message).toBe("Subscribed successfully");
  });
});

describe("contact.send", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("successfully sends a contact message", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.send({
      name: "John Doe",
      email: "john@example.com",
      message: "I'm interested in learning more about the book.",
    });

    expect(result.success).toBe(true);
    expect(result.message).toBe("Message sent successfully");
  });

  it("rejects empty name", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.send({
        name: "",
        email: "john@example.com",
        message: "Test message",
      })
    ).rejects.toThrow();
  });

  it("rejects invalid email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.send({
        name: "John Doe",
        email: "not-an-email",
        message: "Test message",
      })
    ).rejects.toThrow();
  });

  it("rejects empty message", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.send({
        name: "John Doe",
        email: "john@example.com",
        message: "",
      })
    ).rejects.toThrow();
  });
});
