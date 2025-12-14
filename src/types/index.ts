export interface AuthUser {
  id: string;
  email: string;
  username: string;
  avatar?: string;
}

export interface Story {
  id: string;
  user_id: string;
  title: string;
  genre: string;
  description: string | null;
  cover_image: string | null;
  word_count: number;
  is_completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface StoryChapter {
  id: string;
  story_id: string;
  chapter_number: number;
  content: string;
  choices: string[] | null;
  selected_choice_index: number | null;
  created_at: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  choices?: string[];
}

export interface SubscriptionTier {
  tier: 'free' | 'pro' | 'studio';
  subscribed: boolean;
  subscription_end: string | null;
}
