import { Injectable } from '@angular/core';
import { AuthChangeEvent, Session } from '@supabase/supabase-js';
import { supabase } from '../supabase.client';
import { SignInCredentials, SignUpCredentials } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  signIn(credentials: SignInCredentials) {
    return supabase.auth.signInWithPassword(credentials);
  }

  signUp(credentials: SignUpCredentials) {
    return supabase.auth.signUp(credentials);
  }

  signOut() {
    return supabase.auth.signOut();
  }

  getSession() {
    return supabase.auth.getSession();
  }

  onAuthStateChange(
    callback: (event: AuthChangeEvent, session: Session | null) => void,
  ) {
    return supabase.auth.onAuthStateChange(callback);
  }
}
