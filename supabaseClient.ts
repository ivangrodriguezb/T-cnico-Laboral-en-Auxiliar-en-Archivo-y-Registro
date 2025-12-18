
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ztyvgwtlfoggpzbimmbc.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0eXZnd3RsZm9nZ3B6YmltbWJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYwNTIxMzAsImV4cCI6MjA4MTYyODEzMH0.2VENz3s7_QedbY2FYdYSD8MVbV4A2wcJXXbY4lKJFMk';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
