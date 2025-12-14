import { useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import { supabase } from '../lib/supabase';
import { mapSupabaseUser, authService } from '../lib/auth';

export function useAuth() {
  const { user, loading, login, logout, setLoading, subscription, setSubscription } = useAuthStore();

  useEffect(() => {
    let mounted = true;

    // Check existing session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (mounted && session?.user) {
        const authUser = mapSupabaseUser(session.user);
        login(authUser);
        
        // Fetch subscription
        try {
          const sub = await authService.getSubscription(session.user.id);
          if (mounted) setSubscription(sub);
        } catch (error) {
          console.error('Error fetching subscription:', error);
        }
      }
      if (mounted) setLoading(false);
    });

    // Listen to auth changes
    const {
      data: { subscription: authSubscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return;

      if (event === 'SIGNED_IN' && session?.user) {
        const authUser = mapSupabaseUser(session.user);
        login(authUser);
        
        // Fetch subscription
        try {
          const sub = await authService.getSubscription(session.user.id);
          if (mounted) setSubscription(sub);
        } catch (error) {
          console.error('Error fetching subscription:', error);
        }
        
        setLoading(false);
      } else if (event === 'SIGNED_OUT') {
        logout();
        setLoading(false);
      } else if (event === 'TOKEN_REFRESHED' && session?.user) {
        const authUser = mapSupabaseUser(session.user);
        login(authUser);
      }
    });

    return () => {
      mounted = false;
      authSubscription.unsubscribe();
    };
  }, [login, logout, setLoading, setSubscription]);

  return {
    user,
    loading,
    logout: async () => {
      await authService.signOut();
      logout();
    },
    subscription,
  };
}
