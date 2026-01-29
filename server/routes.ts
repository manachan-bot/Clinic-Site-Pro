import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      const message = await storage.createContactMessage(input);

      // Send email if API key is present
      if (resend) {
        try {
          await resend.emails.send({
            from: 'Clinic Contact Form <onboarding@resend.dev>',
            to: process.env.CLINIC_EMAIL_RECIPIENT || 'manachanstory@gmail.com',
            subject: `New Contact Message: ${input.subject}`,
            html: `
              <h2>New message from ${input.name}</h2>
              <p><strong>Email:</strong> ${input.email}</p>
              <p><strong>Subject:</strong> ${input.subject}</p>
              <p><strong>Message:</strong></p>
              <p>${input.message}</p>
            `,
          });
        } catch (emailError) {
          console.error("Failed to send email:", emailError);
        }
      } else {
        console.warn("Resend API key missing. Email not sent.");
      }

      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
