import { Router } from 'express';
import { supabase } from '../supabase';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';

const router = Router();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const chatSchema = z.object({
  conversationId: z.string().uuid(),
  message: z.string().min(1),
});

// Middleware to authenticate requests
const authenticate = async (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) return res.status(401).json({ error: 'Unauthorized' });

  req.user = user;
  next();
};

router.post('/', authenticate, async (req: any, res: any) => {
  try {
    const { conversationId, message } = chatSchema.parse(req.body);
    const userId = req.user.id;

    // Verify conversation belongs to user
    const { data: conversation, error: convError } = await supabase
      .from('conversations')
      .select('*')
      .eq('id', conversationId)
      .eq('user_id', userId)
      .single();

    if (convError || !conversation) {
      return res.status(403).json({ error: 'Conversation not found or access denied' });
    }

    // Insert user message
    const { error: msgError } = await supabase.from('messages').insert({
      conversation_id: conversationId,
      role: 'user',
      content: message,
    });

    if (msgError) throw new Error('Failed to save user message');

    // Fetch conversation history
    const { data: history } = await supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });

    const contents = history?.map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }],
    })) || [];

    // Add new user message to contents if not already in history (depends on DB insert latency, but we already inserted it)
    
    // Call Gemini
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents
    });

    const aiMessage = response.text || 'I could not process that request.';

    // Save AI response
    const { data: aiMsgData, error: aiMsgError } = await supabase.from('messages').insert({
      conversation_id: conversationId,
      role: 'ai',
      content: aiMessage,
    }).select().single();

    if (aiMsgError) throw new Error('Failed to save AI message');

    res.json({ message: aiMsgData });
  } catch (error: any) {
    console.error(error);
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid request data' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
