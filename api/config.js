module.exports = function handler(req, res) {
  // Restituisce SOLO URL pubblico e chiave pubblica (anon/publishable) di Supabase.
  // MAI esporre la service_role key! La sicurezza dei dati è garantita dalle policy RLS su Supabase.
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '';

  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    supabaseUrl,
    supabaseAnonKey,
    configured: Boolean(supabaseUrl && supabaseAnonKey)
  });
};
