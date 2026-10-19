import { Injectable } from '@angular/core';
import { AuthChangeEvent, Session } from '@supabase/supabase-js';
import { supabase } from '../supabase.client';
import { SignInCredentials, SignUpCredentials } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  signIn(credentials: SignInCredentials) {
    return this.withLockRetry(() => supabase.auth.signInWithPassword(credentials));
  }

  signUp(credentials: SignUpCredentials) {
    return this.withLockRetry(() => supabase.auth.signUp(credentials));
  }

  signOut() {
    return this.withLockRetry(() => supabase.auth.signOut());
  }

  getSession() {
    return this.withLockRetry(() => supabase.auth.getSession());
  }

  onAuthStateChange(
    callback: (event: AuthChangeEvent, session: Session | null) => void,
  ) {
    return supabase.auth.onAuthStateChange(callback);
  }

  private async withLockRetry<T>(operation: () => Promise<T>): Promise<T> {
    const maxRetries = 2;

    for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
      try {
        return await operation();
      } catch (error) {
        const message = (error as Error).message ?? '';
        const isLockError = message.includes('LockAcquireTimeoutError');

        if (!isLockError || attempt === maxRetries) {
          throw error;
        }

        await this.delay(150 * (attempt + 1));
      }
    }

    throw new Error('Unexpected auth retry state');
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }
}
