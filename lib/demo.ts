/**
 * Single runtime switch for "no-backend" mode.
 *
 * When NEXT_PUBLIC_ENABLE_DEMO_FALLBACK=true the app runs with NO auth and NO
 * live Supabase dependency: every login gate is short-circuited and every data
 * loader returns static placeholder data. Flip the flag off (or remove it) to
 * restore the real login + live-data behavior exactly — no code changes needed.
 */
export function isDemoMode(): boolean {
  return process.env.NEXT_PUBLIC_ENABLE_DEMO_FALLBACK === "true";
}

/**
 * True when the login requirement is disabled. Aliased to the demo flag so a
 * single switch controls both "open every page" and "show placeholder data".
 * Named separately so auth-guard short-circuits read by intent.
 */
export function isAuthDisabled(): boolean {
  return isDemoMode();
}
