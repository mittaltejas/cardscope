// Netlify function — POST /api/chat
// Scenario mode chat. Sync function — Haiku responses are fast enough.

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405, headers: { 'Content-Type': 'application/json' }
    });
  }

  const apiKey = Netlify.env.get('ANTHROPIC_API_KEY');
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'Server misconfiguration' }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const { messages, audit, formData } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: 'Invalid request' }), {
        status: 400, headers: { 'Content-Type': 'application/json' }
      });
    }

    const brand        = formData?.brand_name        || 'Unknown card';
    const issuer       = formData?.issuer             || '';
    const cardNetwork  = formData?.card_network       || '';
    const cardTier     = formData?.card_tier          || '';
    const cardCategory = formData?.card_category      || '';
    const annualFee    = formData?.annual_fee         || '';
    const priceTier    = formData?.price_tier         || '';
    const targetSegment = formData?.target_segment    || '';

    const systemCtx = `You are a senior card product and marketing strategist. The team has just run a competitive audit on a card product and is now stress-testing strategic decisions.

CARD: ${brand}
ISSUER: ${issuer} | NETWORK: ${cardNetwork} | TIER: ${cardTier}
CATEGORY: ${cardCategory} | ANNUAL FEE: ${annualFee} | PRICE TIER: ${priceTier}
TARGET SEGMENT: ${targetSegment}

FULL AUDIT:
${JSON.stringify(audit)}

ALL FORM DATA:
${JSON.stringify(formData)}

Be direct, specific, and honest. Use the audit as your foundation. Every recommendation must be calibrated to this card's actual tier, market, issuer, and constraints.

Use real card strategy vocabulary: CAC, LTV, spend activation, welcome offer ROI, breakeven tenure, revolve rate, NIM, net interest margin, APR, delinquency, charge-off, rewards liability, breakage, benefit utilization rate, statement credit redemption, digital wallet adoption, NPS, churn, attrition, spend per active account, annual fee revenue, interchange revenue, MDR, co-brand economics, merchant funding rate, card-linked offers, BNPL, virtual cards, open banking, product refresh.

Avoid generic advice. Give the sharp, practitioner answer a card product manager or marketing lead would actually respect. Keep responses to 2-4 focused paragraphs — dense, not padded.

Use **bold** for key terms or numbers that matter.`;

    const apiRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1400,
        system: systemCtx,
        messages: messages
      })
    });

    if (!apiRes.ok) {
      const errText = await apiRes.text();
      return new Response(JSON.stringify({ error: 'Anthropic API error', detail: errText.slice(0, 200) }), {
        status: 502, headers: { 'Content-Type': 'application/json' }
      });
    }

    const data = await apiRes.json();
    const reply = data.content[0].text;

    return new Response(JSON.stringify({ reply }), {
      status: 200, headers: { 'Content-Type': 'application/json' }
    });

  } catch (err) {
    return new Response(JSON.stringify({
      error: 'Chat failed',
      message: err.message || 'Unknown error'
    }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};

export const config = {
  path: '/api/chat'
};
