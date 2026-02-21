// pages/api/tebex/packages.js
export default async function handler(req, res) {
  const apiKey = process.env.TEBEX_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'TEBEX_API_KEY not configured' });
  }

  try {
    const response = await fetch('https://plugin.tebex.io/packages', {
      headers: {
        'X-Tebex-Secret': apiKey,
      },
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: 'Failed to fetch packages from Tebex' });
    }

    const data = await response.json();
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}
