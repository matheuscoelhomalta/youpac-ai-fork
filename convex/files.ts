import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { clientIdArg, getUserId } from "./utils";

// This mutation generates an upload URL for the client to upload files directly
export const generateUploadUrl = mutation({
  args: { ...clientIdArg },
  handler: async (ctx, args) => {
    // Allow authenticated users or anonymous users with a clientId
    const userId = await getUserId(ctx, args.clientId);
    if (!userId) throw new Error("Unauthorized");
    return await ctx.storage.generateUploadUrl();
  },
});

// This stores the file reference after upload
export const createVideoFile = mutation({
  args: {
    storageId: v.id("_storage"),
    title: v.string(),
    ...clientIdArg,
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx, args.clientId);
    if (!userId) throw new Error("Unauthorized");
    
    const url = await ctx.storage.getUrl(args.storageId);
    
    return {
      storageId: args.storageId,
      url,
    };
  },
});

// Query to get URL from storage ID
export const getUrl = query({
  args: {
    storageId: v.id("_storage"),
  },
  handler: async (ctx, args) => {
    return await ctx.storage.getUrl(args.storageId);
  },
});
