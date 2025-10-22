import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import Stripe from "stripe";

// Initialize Stripe only if secret key is available
let stripe: Stripe | null = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2025-09-30.clover",
  });
}

export async function registerRoutes(app: Express): Promise<Server> {
  // API route to create Stripe Checkout Session
  app.post("/api/create-checkout-session", async (req, res) => {
    if (!stripe) {
      return res.status(503).json({
        success: false,
        error: "Stripe not configured. Please add STRIPE_SECRET_KEY to environment variables.",
      });
    }

    try {
      const { priceId, mode = "payment", discount = 0 } = req.body;
      
      // For this landing page, we'll use a simple one-time payment
      // In production, you would create a Product and Price in Stripe Dashboard
      const basePrice = 97; // R$ 97
      const finalPrice = discount > 0 ? Math.round(basePrice * (1 - discount)) : basePrice;

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "brl",
              product_data: {
                name: "Panetone Gourmet Lucrativo - Guia Completo",
                description: "35 Receitas Exclusivas + Estratégias Completas de Lucro",
              },
              unit_amount: finalPrice * 100, // Convert to cents
            },
            quantity: 1,
          },
        ],
        mode: mode,
        success_url: `${req.headers.origin || "http://localhost:5000"}/sucesso?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${req.headers.origin || "http://localhost:5000"}`,
      });

      res.json({ success: true, url: session.url });
    } catch (error: any) {
      console.error("Error creating checkout session:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // API route to create a lead
  app.post("/api/leads", async (req, res) => {
    try {
      const validatedData = insertLeadSchema.parse(req.body);
      const lead = await storage.createLead(validatedData);
      res.json({ success: true, lead });
    } catch (error: any) {
      if (error.name === "ZodError") {
        const validationError = fromZodError(error);
        res.status(400).json({ success: false, error: validationError.message });
      } else {
        console.error("Error creating lead:", error);
        res.status(500).json({ success: false, error: "Erro ao salvar lead" });
      }
    }
  });

  // API route to get all leads (for admin purposes)
  app.get("/api/leads", async (req, res) => {
    try {
      const allLeads = await storage.getAllLeads();
      res.json({ success: true, leads: allLeads });
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ success: false, error: "Erro ao buscar leads" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
