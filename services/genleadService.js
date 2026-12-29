// [GenLead Integration] Universal Lead Capture API (/api/v1/leads/capture) service for Inxyme
const GENLEAD_CAPTURE_URL =
  process.env.GENLEAD_CAPTURE_URL;
const GENLEAD_API_KEY =
  process.env.GENLEAD_API_KEY;

async function pushToGenlead(leadData) {
  try {
    const payload = {
      name: leadData.name || "Website Lead",
      phone: leadData.phone,
      email: leadData.email || undefined,
      university: leadData.university || leadData.course || undefined,
      courses: leadData.course || leadData.courses || "SAP",
      page_url: leadData.page_url || undefined,
      utm_source: leadData.utm_source || undefined,
      utm_medium: leadData.utm_medium || undefined,
      utm_campaign: leadData.utm_campaign || undefined,
      gclid: leadData.gclid || undefined,
      fbclid: leadData.fbclid || undefined,
    };

    if (!payload.phone) return null;

    const response = await fetch(GENLEAD_CAPTURE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": GENLEAD_API_KEY,
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    if (!response.ok || !data.success) {
      console.warn(`[GENLEAD CAPTURE WARNING] HTTP ${response.status}:`, data);
    } else {
      console.log(
        `[GENLEAD CAPTURE SUCCESS] Lead ID: ${data.lead_id}, Team ID: ${data.team_id}, Source: ${data.lead_source}`
      );
    }
    return data;
  } catch (err) {
    console.error("[GENLEAD CAPTURE ERROR]:", err.message);
    return null;
  }
}

module.exports = { pushToGenlead };
