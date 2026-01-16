import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { nationSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/radar", async (req, res) => {
    try {
      const monthParam = req.query.month as string | undefined;
      const nationParam = req.query.nation as string | undefined;

      const month = monthParam || await storage.getLatestMonth();
      
      const nationResult = nationSchema.safeParse(nationParam || "domestic");
      if (!nationResult.success) {
        return res.status(400).json({ error: "Invalid nation parameter. Use 'domestic' or 'export'." });
      }
      const nation = nationResult.data;

      const data = await storage.getRadarData(month, nation);
      
      if (!data) {
        return res.status(404).json({ error: "No data found for the specified month and nation." });
      }

      return res.json(data);
    } catch (error) {
      console.error("Error fetching radar data:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/radar/latest-month", async (_req, res) => {
    try {
      const latestMonth = await storage.getLatestMonth();
      return res.json({ month: latestMonth });
    } catch (error) {
      console.error("Error fetching latest month:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  return httpServer;
}
