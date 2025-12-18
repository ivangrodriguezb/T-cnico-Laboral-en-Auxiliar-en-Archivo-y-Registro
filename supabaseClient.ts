
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qptojbogjiovtojacwjj.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFwdG9qYm9namlvdnRvamFjd2pqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYwNjI0NDUsImV4cCI6MjA4MTYzODQ0NX0.DjbhPFZ25jXxzyUL7WSCEEu5F4vM--2HQ8Ix541LcMQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
