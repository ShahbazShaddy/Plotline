export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string;
          email: string;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          username: string;
          email: string;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          email?: string;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      stories: {
        Row: {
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
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          genre: string;
          description?: string | null;
          cover_image?: string | null;
          word_count?: number;
          is_completed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          genre?: string;
          description?: string | null;
          cover_image?: string | null;
          word_count?: number;
          is_completed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      story_chapters: {
        Row: {
          id: string;
          story_id: string;
          chapter_number: number;
          content: string;
          choices: any | null;
          selected_choice_index: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          story_id: string;
          chapter_number: number;
          content: string;
          choices?: any | null;
          selected_choice_index?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          story_id?: string;
          chapter_number?: number;
          content?: string;
          choices?: any | null;
          selected_choice_index?: number | null;
          created_at?: string;
        };
      };
      subscribers: {
        Row: {
          id: string;
          user_id: string;
          email: string;
          stripe_customer_id: string | null;
          subscribed: boolean;
          subscription_tier: 'free' | 'pro' | 'studio';
          subscription_end: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          email: string;
          stripe_customer_id?: string | null;
          subscribed?: boolean;
          subscription_tier?: 'free' | 'pro' | 'studio';
          subscription_end?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          email?: string;
          stripe_customer_id?: string | null;
          subscribed?: boolean;
          subscription_tier?: 'free' | 'pro' | 'studio';
          subscription_end?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}
