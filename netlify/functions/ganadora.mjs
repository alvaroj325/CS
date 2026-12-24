export default async () => {
  // Hora oficial: 24/12/2026 a las 3:00 p. m. en Perú (UTC-5).
  const revealAt = Date.UTC(2026, 11, 24, 19, 16, 0);

  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    "Pragma": "no-cache",
    "Expires": "0"
  };

  if (Date.now() < revealAt) {
    return new Response(JSON.stringify({
      disponible: false,
      mensaje: "La revelación aún no está disponible."
    }), { status: 403, headers });
  }

  const ganadora = Netlify.env.get("WINNER_NAME");
  if (!ganadora) {
    return new Response(JSON.stringify({
      error: "Falta configurar la variable WINNER_NAME en Netlify."
    }), { status: 500, headers });
  }

  return new Response(JSON.stringify({
    disponible: true,
    ganadora
  }), { status: 200, headers });
};
