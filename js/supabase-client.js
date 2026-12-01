(() => {
  const config = window.PORTFOLIO_SUPABASE;
  const isConfigured = Boolean(
    config
    && /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(config.url)
    && config.anonKey
    && config.anonKey !== "YOUR_SUPABASE_ANON_KEY"
  );
  let client;

  function getClient() {
    if (!isConfigured) {
      throw new Error("Add your Supabase project URL and public anon key to js/supabase-config.js.");
    }

    if (!window.supabase?.createClient) {
      throw new Error("The Supabase client could not load. Check your internet connection and reload the page.");
    }

    if (!client) {
      client = window.supabase.createClient(config.url, config.anonKey, {
        auth: {
          autoRefreshToken: true,
          detectSessionInUrl: true,
          persistSession: true
        }
      });
    }

    return client;
  }

  window.portfolioSupabase = { getClient, isConfigured: () => isConfigured };
})();
