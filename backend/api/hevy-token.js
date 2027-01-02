export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { code, redirectUri } = req.body || {};
  if (!code) {
    return res.status(400).json({ error: "Falta el parámetro code" });
  }

  const clientId = process.env.HEVY_CLIENT_ID;
  const clientSecret = process.env.HEVY_CLIENT_SECRET;
  const resolvedRedirectUri = redirectUri || process.env.HEVY_REDIRECT_URI;

  if (!clientId || !clientSecret || !resolvedRedirectUri) {
    return res.status(500).json({ error: "Faltan variables de entorno de Hevy" });
  }

  try {
    // Ajusta la URL/body exactos si el Developer Portal de Hevy indica otro endpoint o PKCE
    const body = new URLSearchParams({
      grant_type: "authorization_code",
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: resolvedRedirectUri,
    });

    const tokenRes = await fetch("https://api.hevyapp.com/oauth/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });

    const data = await tokenRes.json().catch(() => ({}));
    if (!tokenRes.ok) {
      return res.status(tokenRes.status).json({
        error: "Error intercambiando el code en Hevy",
        details: data,
      });
    }

    // Idealmente guarda refresh_token en servidor/DB (p. ej. Supabase) y devuelve solo sesión mínima
    return res.status(200).json({
      access_token: data.access_token,
      expires_in: data.expires_in,
      token_type: data.token_type || "Bearer",
    });
  } catch (err) {
    return res.status(500).json({ error: "Fallo de red hacia Hevy" });
  }
}