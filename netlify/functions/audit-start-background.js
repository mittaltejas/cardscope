// Netlify Background Function — POST /api/audit-start
// Client generates the jobId and fires this without waiting.
// Filename ends in -background so Netlify gives it up to 15 minutes.
// Stores result in Netlify Blobs so audit-status can retrieve it.

import { getStore } from "@netlify/blobs";

function buildPrompt(f) {
  const brand           = f.brand_name            || 'Unknown card';
  const issuer          = f.issuer                || 'Not specified';
  const hqMarket        = f.hq_market             || 'Not specified';
  const cardNetwork     = f.card_network          || 'Not specified';
  const cardTier        = f.card_tier             || 'Not specified';
  const cardCategory    = f.card_category         || 'Not specified';
  const annualFee       = f.annual_fee            || 'Not specified';
  const targetSegment   = f.target_segment        || 'Not specified';
  const welcomeOffer    = f.welcome_offer         || 'Not specified';
  const welcomeDetail   = f.welcome_offer_detail  || 'Not specified';
  const acqChannel      = f.acq_channel           || 'Not specified';
  const acqMetric       = f.acq_metric            || 'Not specified';
  const rewardsCurrency = f.rewards_currency      || 'Not specified';
  const earnStructure   = f.earn_structure        || 'Not specified';
  const topEarnCat      = f.top_earn_category     || 'Not specified';
  const engLevers       = f.engagement_levers     || 'Not specified';
  const priceTier       = f.price_tier            || 'Not specified';
  const personality     = f.personality           || 'Not specified';
  const primaryOccasion = f.primary_occasion      || 'Not specified';
  const brief           = f.brief                 || 'Not specified';

  const c1 = `${f.c1_name || 'Not named'} — ${f.c1_pos || ''}${f.c1_threat ? ': ' + f.c1_threat : ''}`;
  const c2 = `${f.c2_name || 'Not named'} — ${f.c2_pos || ''}${f.c2_threat ? ': ' + f.c2_threat : ''}`;
  const c3 = `${f.c3_name || 'Not named'} — ${f.c3_pos || ''}${f.c3_threat ? ': ' + f.c3_threat : ''}`;

  return `You are a senior card product and marketing strategist with 25+ years advising issuers, card networks, and financial institutions across North America. You have deep expertise in card acquisition economics, rewards program design, portfolio health management, member engagement strategy, co-brand partnerships, product innovation, and project management for card initiatives.

Run a rigorous, no-fluff card product audit across all three dimensions: product strategy, marketing strategy, and project/initiative management. Be ruthlessly specific — name real competing cards, cite real welcome offer benchmarks, reference actual earn rates, fee-to-value breakdowns, and industry activation benchmarks. The competitive landscape section is the core of the output.

CARD PROFILE:
Product Name: ${brand}
Issuer: ${issuer}
Primary Market: ${hqMarket}
Card Network: ${cardNetwork}

PRODUCT ARCHITECTURE:
Card Tier: ${cardTier}
Category: ${cardCategory}
Annual Fee Band: ${annualFee}
Target Cardholder Segment: ${targetSegment}

ACQUISITION & OFFER:
Welcome Offer Type: ${welcomeOffer}
Welcome Offer Detail: ${welcomeDetail}
Primary Acquisition Channel: ${acqChannel}
Acquisition Focus Metric: ${acqMetric}

REWARDS & ENGAGEMENT:
Rewards Currency: ${rewardsCurrency}
Earn Rate Structure: ${earnStructure}
Top Earn Category / Rate: ${topEarnCat}
Key Engagement Benefits: ${engLevers}

POSITIONING:
Competitive Tier: ${priceTier}
Brand Personality: ${personality}
Primary Cardholder Occasion: ${primaryOccasion}

COMPETITIVE SET:
1. ${c1}
2. ${c2}
3. ${c3}

STRATEGIC BRIEF (what this audit should focus on):
${brief}

Return ONLY valid JSON — no markdown fences, no preamble:
{
  "verdict": {
    "signal": "green|yellow|red",
    "headline": "sharp 8-10 word headline capturing the card's strategic position",
    "summary": "3-5 sentences. Honest overall assessment. Biggest priorities called out directly. Calibrated to this card's actual tier, market, and competitive set."
  },
  "competitive": {
    "intro_paragraphs": ["2-3 sentences of specific competitive landscape analysis — name real competing cards, describe acquisition economics and rewards benchmarks and where the white space is", "second paragraph continuing with market dynamics, fee-to-value positioning clusters, and the structural forces at play"],
    "market_dynamics": "1 paragraph on the forces shaping competition in this card category right now — interest rate environment, rewards inflation, CAC escalation, digital-first challenger cards, co-brand consolidation, regulatory shifts on interchange.",
    "competitors": [
      {
        "name": "competitor card name",
        "positioning": "their actual market positioning in 1-2 sentences — annual fee, key benefit anchor, target segment",
        "strengths": ["specific card strength 1 with real details", "specific strength 2"],
        "weaknesses": ["specific weakness 1", "specific weakness 2"],
        "threat_level": "high|medium|low",
        "opportunity_gap": "the specific positioning, segment, or benefit gap this card can exploit against THIS competitor. Concrete and actionable."
      }
    ],
    "white_space": "the specific underserved positioning, segment, or benefit territory this card can own. Name the cardholder, the occasion, and the product mechanics.",
    "white_space_headline": "6-8 words capturing the white space — with <strong> for the key noun",
    "differentiation_score": 65,
    "differentiation_headline": "7-10 words capturing the differentiation story — use <em> and <strong> for emphasis",
    "differentiation_rationale": "2-3 sentences explaining the score honestly — rewards cost sustainability, fee-to-value ratio, offer competitiveness, benefit defensibility, segment clarity.",
    "vulnerabilities": ["specific competitive vulnerability 1", "specific vulnerability 2", "specific vulnerability 3"],
    "advantages": ["specific competitive advantage 1", "specific advantage 2", "specific advantage 3"],
    "competitive_moat": "what makes this card defensible long-term — co-brand exclusivity, benefit ecosystem, spend data, brand premium, issuer balance sheet, network effects, segment ownership.",
    "competitive_moat_headline": "6-8 words capturing the moat — use <em> and <strong>"
  },
  "acquisition": {
    "priority": "critical|watch|strong",
    "headline": "8-10 word headline on acquisition strategy — use <em> and <strong>",
    "insights": "substantive paragraph on welcome offer competitiveness vs category benchmarks, CAC trajectory, channel mix efficiency, spend activation mechanics, days-to-first-use optimization, breakeven tenure, and what the acquisition economics look like against comparable cards. Use vocabulary: CAC, LTV, spend activation, welcome offer ROI, breakeven tenure, pull-through rate, activation rate.",
    "actions": ["specific acquisition action 1", "specific acquisition action 2", "specific acquisition action 3"]
  },
  "portfolio_health": {
    "priority": "critical|watch|strong",
    "headline": "8-10 word headline on portfolio health — use <em> and <strong>",
    "insights": "substantive paragraph on portfolio yield, revolve rate economics, NIM, delinquency and charge-off trajectory, fee revenue per account, rewards liability and breakage assumptions, attrition drivers, and the path to sustainable per-account profitability. Use vocabulary: NIM, revolve rate, charge-off, delinquency, rewards liability, breakage, annual fee revenue, spend per active account, COGS of rewards.",
    "actions": ["specific portfolio health action 1", "specific portfolio health action 2", "specific portfolio health action 3"]
  },
  "member_engagement": {
    "priority": "critical|watch|strong",
    "headline": "8-10 word headline on member engagement — use <em> and <strong>",
    "insights": "substantive paragraph on benefit utilization rates, digital engagement depth, statement credit redemption rates, loyalty program stickiness, NPS drivers, app engagement, cardholder lifecycle management, and the engagement mechanics that reduce attrition. Use vocabulary: benefit utilization, digital wallet adoption, NPS, churn, app engagement rate, statement credit redemption, loyalty flywheel, tenure segmentation.",
    "actions": ["specific member engagement action 1", "specific member engagement action 2", "specific member engagement action 3"]
  },
  "merchant_marketing": {
    "priority": "critical|watch|strong",
    "headline": "8-10 word headline on merchant and co-brand strategy — use <em> and <strong>",
    "insights": "substantive paragraph on co-brand partnership economics, merchant funding of rewards, card-linked offers, acceptance strategy, merchant category concentration, and how the merchant side of the business either amplifies or undermines the cardholder value proposition. Use vocabulary: merchant funding rate, co-brand economics, card-linked offers, MDR, merchant category management, acceptance coverage, offer redemption rates.",
    "actions": ["specific merchant or co-brand action 1", "specific merchant or co-brand action 2", "specific merchant or co-brand action 3"]
  },
  "product_innovation": {
    "priority": "critical|watch|strong",
    "headline": "8-10 word headline on product innovation and project priorities — use <em> and <strong>",
    "insights": "substantive paragraph on new product development opportunities, feature roadmap priorities, digital-first capabilities needed (BNPL, virtual cards, spend analytics, open banking), benefit refresh cadence, competitive response to fintech challengers, and the innovation investments and project management rigor required to defend and grow the card's position. Use vocabulary: BNPL, virtual cards, open banking, spend analytics, product refresh, benefit rationalization, fintech disruption, digital wallet integration, PMO, control management.",
    "actions": ["specific product innovation or project action 1", "specific product innovation or project action 2", "specific product innovation or project action 3"]
  }
}`;
}

export default async (req) => {
  console.log('[cs-bg] audit-start-background invoked');
  const store = getStore('cardscope-audits');
  let jobId;

  try {
    const body = await req.json();
    jobId = body.jobId;
    console.log('[cs-bg] jobId:', jobId);

    if (!jobId) {
      return new Response('Missing jobId', { status: 400 });
    }

    await store.setJSON(jobId, { status: 'processing', createdAt: Date.now() });

    const apiKey = Netlify.env.get('ANTHROPIC_API_KEY');
    if (!apiKey) {
      console.log('[cs-bg] no API key');
      await store.setJSON(jobId, { status: 'error', error: 'Server misconfiguration — API key missing' });
      return new Response('No API key', { status: 500 });
    }

    const prompt = buildPrompt(body);
    console.log('[cs-bg] calling Anthropic for card:', body.brand_name);

    const apiRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 8000,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    console.log('[cs-bg] Anthropic status:', apiRes.status);

    if (!apiRes.ok) {
      const errText = await apiRes.text();
      console.log('[cs-bg] Anthropic error:', errText.slice(0, 300));
      await store.setJSON(jobId, {
        status: 'error',
        error: 'Anthropic API error',
        detail: errText.slice(0, 500)
      });
      return new Response('API error', { status: 502 });
    }

    const data = await apiRes.json();
    let text = (data.content[0].text || '').trim();
    text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();

    console.log('[cs-bg] parsing JSON...');
    const audit = JSON.parse(text);

    await store.setJSON(jobId, {
      status: 'complete',
      audit,
      completedAt: Date.now()
    });

    console.log('[cs-bg] DONE for jobId:', jobId);
    return new Response('OK', { status: 200 });

  } catch (err) {
    console.log('[cs-bg] error:', err.message);
    if (jobId) {
      await store.setJSON(jobId, {
        status: 'error',
        error: err.message || 'Unknown error',
        completedAt: Date.now()
      });
    }
    return new Response('Error', { status: 500 });
  }
};

export const config = {
  path: '/api/audit-start'
};
