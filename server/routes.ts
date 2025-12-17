import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPasteSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/pastes", async (req, res) => {
    try {
      const result = insertPasteSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error.errors[0]?.message || "Content is required" });
      }

      if (!result.data.content.trim()) {
        return res.status(400).json({ error: "Content cannot be empty" });
      }

      const paste = await storage.createPaste(result.data);
      return res.status(201).json(paste);
    } catch (error) {
      console.error("Error creating paste:", error);
      return res.status(500).json({ error: "Failed to create paste" });
    }
  });

  app.get("/api/pastes/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const paste = await storage.getPaste(id);
      
      if (!paste) {
        return res.status(404).json({ error: "Paste not found" });
      }

      return res.json(paste);
    } catch (error) {
      console.error("Error fetching paste:", error);
      return res.status(500).json({ error: "Failed to fetch paste" });
    }
  });

  return httpServer;
}
