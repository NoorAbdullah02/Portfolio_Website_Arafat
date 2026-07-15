import express from "express";
import { addMessage, getMessages, markRead, deleteMessage } from "../db.js";
import { requireAuth } from "./auth.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Enter a valid email address." });
  }

  try {
    const saved = await addMessage({ name, email, message });
    return res.status(201).json({ ok: true, message: saved });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error." });
  }
});

router.get("/", requireAuth, async (req, res) => {
  try {
    const messages = await getMessages();
    res.json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error." });
  }
});

router.patch("/:id/read", requireAuth, async (req, res) => {
  try {
    const updated = await markRead(req.params.id, req.body?.read ?? true);
    if (!updated) return res.status(404).json({ error: "Message not found." });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error." });
  }
});

router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const ok = await deleteMessage(req.params.id);
    if (!ok) return res.status(404).json({ error: "Message not found." });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error." });
  }
});

export default router;
