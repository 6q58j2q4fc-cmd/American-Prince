import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, subscribers, InsertSubscriber, contactMessages, InsertContactMessage } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============================================
// Subscriber Functions
// ============================================

/**
 * Add a new subscriber to the newsletter/notification list
 */
export async function addSubscriber(subscriber: InsertSubscriber): Promise<{ success: boolean; message: string }> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot add subscriber: database not available");
    return { success: false, message: "Database not available" };
  }

  try {
    // Check if subscriber already exists
    const existing = await db.select().from(subscribers).where(eq(subscribers.email, subscriber.email)).limit(1);
    
    if (existing.length > 0) {
      // Update existing subscriber to active if they were inactive
      await db.update(subscribers)
        .set({ isActive: true, subscriptionType: subscriber.subscriptionType })
        .where(eq(subscribers.email, subscriber.email));
      return { success: true, message: "Subscription updated successfully" };
    }

    await db.insert(subscribers).values(subscriber);
    return { success: true, message: "Subscribed successfully" };
  } catch (error) {
    console.error("[Database] Failed to add subscriber:", error);
    return { success: false, message: "Failed to subscribe" };
  }
}

/**
 * Get all active subscribers
 */
export async function getActiveSubscribers() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get subscribers: database not available");
    return [];
  }

  try {
    const result = await db.select().from(subscribers).where(eq(subscribers.isActive, true));
    return result;
  } catch (error) {
    console.error("[Database] Failed to get subscribers:", error);
    return [];
  }
}

// ============================================
// Contact Message Functions
// ============================================

/**
 * Save a contact form submission
 */
export async function saveContactMessage(message: InsertContactMessage): Promise<{ success: boolean; message: string }> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot save contact message: database not available");
    return { success: false, message: "Database not available" };
  }

  try {
    await db.insert(contactMessages).values(message);
    return { success: true, message: "Message sent successfully" };
  } catch (error) {
    console.error("[Database] Failed to save contact message:", error);
    return { success: false, message: "Failed to send message" };
  }
}

/**
 * Get all contact messages (for admin)
 */
export async function getContactMessages() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get contact messages: database not available");
    return [];
  }

  try {
    const result = await db.select().from(contactMessages).orderBy(contactMessages.createdAt);
    return result;
  } catch (error) {
    console.error("[Database] Failed to get contact messages:", error);
    return [];
  }
}

/**
 * Mark a contact message as read
 */
export async function markMessageAsRead(messageId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot mark message as read: database not available");
    return false;
  }

  try {
    await db.update(contactMessages).set({ isRead: true }).where(eq(contactMessages.id, messageId));
    return true;
  } catch (error) {
    console.error("[Database] Failed to mark message as read:", error);
    return false;
  }
}
