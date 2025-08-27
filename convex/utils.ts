import { v } from "convex/values";

export const clientIdArg = { clientId: v.optional(v.string()) } as const;

export async function getUserId(ctx: any, clientId?: string | null) {
  const identity = await ctx.auth.getUserIdentity?.();
  const userId = identity?.subject ?? clientId ?? null;
  return userId;
}

