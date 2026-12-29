import { createClient } from "@supabase/supabase-js";
export const url = "https://fhpxstqodarashqcvlui.supabase.co";
// Public browser key. Authorization is enforced by the project's row policies.
export const supabase = createClient(
  url,
  "sb_publishable_xZXz9oS-ItWrdxRBSC82QA_vjW49oZT",
  // The account page handles the email callback and reports any errors.
  { auth: { flowType: "pkce", detectSessionInUrl: false } },
);
