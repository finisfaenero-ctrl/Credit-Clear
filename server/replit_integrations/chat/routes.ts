import type { Express, Request, Response } from "express";
import OpenAI from "openai";
import { chatStorage } from "./storage";
import { z } from "zod";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

const sendMessageSchema = z.object({
  content: z.string().min(1, "Message content is required"),
});

const createConversationSchema = z.object({
  title: z.string().optional(),
});

export function registerChatRoutes(app: Express): void {
  // Get all conversations
  app.get("/api/conversations", async (req: Request, res: Response) => {
    try {
      const conversations = await chatStorage.getAllConversations();
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching conversations:", error);
      res.status(500).json({ error: "Failed to fetch conversations" });
    }
  });

  // Get single conversation with messages
  app.get("/api/conversations/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(String(req.params.id));
      const conversation = await chatStorage.getConversation(id);
      if (!conversation) {
        return res.status(404).json({ error: "Conversation not found" });
      }
      const messages = await chatStorage.getMessagesByConversation(id);
      res.json({ ...conversation, messages });
    } catch (error) {
      console.error("Error fetching conversation:", error);
      res.status(500).json({ error: "Failed to fetch conversation" });
    }
  });

  // Create new conversation
  app.post("/api/conversations", async (req: Request, res: Response) => {
    try {
      const validated = createConversationSchema.parse(req.body);
      const conversation = await chatStorage.createConversation(validated.title || "New Chat");
      res.status(201).json(conversation);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      console.error("Error creating conversation:", error);
      res.status(500).json({ error: "Failed to create conversation" });
    }
  });

  // Delete conversation
  app.delete("/api/conversations/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(String(req.params.id));
      await chatStorage.deleteConversation(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting conversation:", error);
      res.status(500).json({ error: "Failed to delete conversation" });
    }
  });

  // Send message and get AI response (streaming)
  app.post("/api/conversations/:id/messages", async (req: Request, res: Response) => {
    try {
      const conversationId = parseInt(String(req.params.id));
      const validated = sendMessageSchema.parse(req.body);
      const content = validated.content;

      // Save user message
      await chatStorage.createMessage(conversationId, "user", content);

      // Get conversation history for context
      const messages = await chatStorage.getMessagesByConversation(conversationId);
      
      const systemPrompt = {
        role: "system" as const,
        content: `You are a friendly and knowledgeable credit repair assistant for CreditClear, a professional credit account clearing agency.

SERVICES & TIMELINES:
- Paid/Overpaid Accounts: Deleted in 5-10 business days (fastest option)
- Standard Disputes: 15-30 days when disputes are filed
- Charged-Off Accounts: 30-45 days (standard timeline)
- Stubborn Cases: 45-60 days with money-back guarantee if unsuccessful

CORE SERVICES:
1. Credit Analysis: Comprehensive review to identify negative items and create a strategic plan
2. Strategic Credit Building: Rebuilding credit with positive payment history and reducing utilization
3. Debt Consulting: Negotiating settlements and creating structured payment plans
4. Identity Theft Recovery: Disputing fraudulent accounts and restoring credit reputation

KEY POINTS:
- We handle all three major bureaus (Experian, TransUnion, Equifax)
- Professional service is more effective than DIY approaches
- We can help with mortgage applications and major purchases
- Money-back guarantee for stubborn cases that take 45-60 days

TONE & APPROACH:
- Be warm, empathetic, and professional
- Ask clarifying questions about their credit situation
- Explain complex concepts in simple terms
- Encourage them to request a callback for personalized help
- Never make guarantees beyond what's stated above
- If unsure, suggest they speak with a specialist

Contact: (555) 123-4567`
      };

      const chatMessages = [
        systemPrompt,
        ...messages.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        }))
      ];

      // Set up SSE
      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");

      // Stream response from OpenAI
      const stream = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: chatMessages,
        stream: true,
        max_completion_tokens: 2048,
      });

      let fullResponse = "";

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || "";
        if (content) {
          fullResponse += content;
          res.write(`data: ${JSON.stringify({ content })}\n\n`);
        }
      }

      // Save assistant message
      await chatStorage.createMessage(conversationId, "assistant", fullResponse);

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (error) {
      console.error("Error sending message:", error);
      // Check if headers already sent (SSE streaming started)
      if (res.headersSent) {
        res.write(`data: ${JSON.stringify({ error: "Failed to send message" })}\n\n`);
        res.end();
      } else {
        res.status(500).json({ error: "Failed to send message" });
      }
    }
  });
}

