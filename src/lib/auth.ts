import { supabase } from './supabase';
import type { AuthUser } from '../types';
import type { User } from '@supabase/supabase-js';

export function mapSupabaseUser(user: User): AuthUser {
  return {
    id: user.id,
    email: user.email!,
    username: user.user_metadata?.username || user.email!.split('@')[0],
    avatar: user.user_metadata?.avatar_url,
  };
}

export class AuthService {
  async signUpWithPassword(
    email: string,
    password: string,
    username: string
  ) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username },
      },
    });
    if (error) throw error;

    // Create profile
    await this.createProfile(data.user!.id, username, email);

    return data.user!;
  }

  async signInWithPassword(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data.user;
  }

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  async createProfile(userId: string, username: string, email: string) {
    const { error } = await supabase.from('profiles').insert({
      id: userId,
      username,
      email,
    });
    if (error && !error.message.includes('duplicate')) throw error;

    // Create subscriber record
    const { error: subError } = await supabase.from('subscribers').insert({
      user_id: userId,
      email,
      subscription_tier: 'free',
    });
    if (subError && !subError.message.includes('duplicate')) throw subError;
  }

  async getSubscription(userId: string) {
    const { data, error } = await supabase
      .from('subscribers')
      .select('subscription_tier, subscribed, subscription_end')
      .eq('user_id', userId)
      .single();

    if (error) throw error;

    return {
      tier: data.subscription_tier,
      subscribed: data.subscribed,
      subscription_end: data.subscription_end,
    };
  }
}

export const authService = new AuthService();
