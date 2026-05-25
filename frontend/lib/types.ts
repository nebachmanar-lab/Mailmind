export interface Email {
  id: number;
  sender: string;
  subject: string;
  body: string;
  received_at: string;
  is_read: boolean;
  is_replied: boolean;
  category: string | null;
  summary: string | null;
  draft_reply: string | null;
  priority_score: number | null;
  sentiment: string | null;
  ai_processed: boolean;
  user_id: number;
}

export interface User {
  id: number;
  email: string;
  is_active: boolean;
}