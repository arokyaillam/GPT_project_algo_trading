import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://kqxeupisgqqboxqdkwen.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtxeGV1cGlzZ3FxYm94cWRrd2VuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgyNzE5NzUsImV4cCI6MjA3Mzg0Nzk3NX0.CNrwv1DbAYIVz8b5PmvcU5rdOutr63wThcoJ8psDggQ"; // 👈 anon key only (safe for frontend)

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
