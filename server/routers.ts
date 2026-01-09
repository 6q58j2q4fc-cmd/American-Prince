import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { addSubscriber, saveContactMessage } from "./db";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Newsletter and notification subscriptions
  subscribe: router({
    newsletter: publicProcedure
      .input(z.object({
        email: z.string().email("Please enter a valid email address"),
      }))
      .mutation(async ({ input }) => {
        const result = await addSubscriber({
          email: input.email,
          subscriptionType: "newsletter",
        });

        // Notify owner about new subscriber
        if (result.success) {
          await notifyOwner({
            title: "New Newsletter Subscriber",
            content: `A new subscriber has joined the American Prince newsletter:\n\nEmail: ${input.email}\nTime: ${new Date().toISOString()}`,
          }).catch(console.error);
        }

        return result;
      }),

    bookNotify: publicProcedure
      .input(z.object({
        email: z.string().email("Please enter a valid email address"),
      }))
      .mutation(async ({ input }) => {
        const result = await addSubscriber({
          email: input.email,
          subscriptionType: "book_notify",
        });

        // Notify owner about book notification request
        if (result.success) {
          await notifyOwner({
            title: "Book Notification Request",
            content: `Someone wants to be notified about the American Prince book:\n\nEmail: ${input.email}\nTime: ${new Date().toISOString()}`,
          }).catch(console.error);
        }

        return result;
      }),

    filmNotify: publicProcedure
      .input(z.object({
        email: z.string().email("Please enter a valid email address"),
      }))
      .mutation(async ({ input }) => {
        const result = await addSubscriber({
          email: input.email,
          subscriptionType: "film_notify",
        });

        // Notify owner about film notification request
        if (result.success) {
          await notifyOwner({
            title: "Film Update Request",
            content: `Someone wants to receive film updates for American Prince:\n\nEmail: ${input.email}\nTime: ${new Date().toISOString()}`,
          }).catch(console.error);
        }

        return result;
      }),
  }),

  // Contact form
  contact: router({
    send: publicProcedure
      .input(z.object({
        name: z.string().min(1, "Name is required").max(255),
        email: z.string().email("Please enter a valid email address"),
        message: z.string().min(1, "Message is required").max(5000),
      }))
      .mutation(async ({ input }) => {
        const result = await saveContactMessage({
          name: input.name,
          email: input.email,
          message: input.message,
        });

        // Notify owner about new contact message
        if (result.success) {
          await notifyOwner({
            title: `New Contact Message from ${input.name}`,
            content: `You have received a new message through the American Prince website:\n\nFrom: ${input.name}\nEmail: ${input.email}\n\nMessage:\n${input.message}\n\nTime: ${new Date().toISOString()}`,
          }).catch(console.error);
        }

        return result;
      }),
  }),
});

export type AppRouter = typeof appRouter;
