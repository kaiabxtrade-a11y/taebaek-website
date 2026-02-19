import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { appendToGoogleSheet } from "./googleSheets";
import { z } from "zod";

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

  inquiry: router({
    submit: publicProcedure
      .input(
        z.object({
          company: z.string(),
          contact: z.string(),
          category: z.string(),
          targetType: z.string().nullable().optional(),
          size: z.string().nullable().optional(),
          filmWidth: z.string().nullable().optional(),
          options: z.array(z.string()).nullable().optional(),
          entranceWidth: z.string().nullable().optional(),
          message: z.string().nullable().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const timestamp = new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' });
        
        await appendToGoogleSheet({
          timestamp,
          company: input.company,
          contact: input.contact,
          category: input.category,
          targetType: input.targetType || '선택 안함',
          size: input.size || '입력 안함',
          filmWidth: input.filmWidth || '입력 안함',
          options: input.options?.join(', ') || '선택 안함',
          entranceWidth: input.entranceWidth ? input.entranceWidth + 'cm' : '입력 안함',
          message: input.message || '없음',
        });
        
        return { success: true };
      }),
  }),

  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),
});

export type AppRouter = typeof appRouter;
