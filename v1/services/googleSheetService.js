const axios = require("axios");

/**
 * Appends lead data to Sales Google Sheet via Google Apps Script Webhook.
 */
exports.appendLeadToGoogleSheet = async (
  lead,
  leadDetail = {},
  sheetName = "Customer Registration",
  targetWorkbook = "SALES"
) => {
  const webhookUrl =
    targetWorkbook === "HR"
      ? process.env.GOOGLE_SHEET_HR_WEBHOOK_URL
      : process.env.GOOGLE_SHEET_SALES_WEBHOOK_URL || process.env.GOOGLE_SHEET_WEBHOOK_URL;

  if (!webhookUrl) {
    console.warn(`[GOOGLE SHEET] Webhook URL for ${targetWorkbook} not configured in .env, skipping.`);
    return { success: false, message: "Webhook URL not configured" };
  }

  try {
    const payload = {
      sheetName,
      "ID": lead.id,
      "Full Name": lead.fullName || "",
      "Email": lead.email || "",
      "Mobile Number": lead.mobileNumber || "",
      "Project": leadDetail.project || "",
      "Occupation Category": leadDetail.occupationCategory || "",
      "Designation": leadDetail.designation || "",
      "Organization": leadDetail.organization || "",
      "Preferred Configuration": leadDetail.preferredConfiguration || "",
      "Estimated Budget": leadDetail.estimatedBudget || "",
      "Source of Visit": leadDetail.sourceOfVisit || "",
      "Referred By": leadDetail.referredBy || "",
      "House No": leadDetail.houseNo || "",
      "Building / Society Name": leadDetail.buildingOrSocietyName || "",
      "Locality": leadDetail.locality || "",
      "City": leadDetail.city || "",
      "Pincode": leadDetail.pincode || "",
      "State": leadDetail.state || "",
      "Country": leadDetail.country || ""
    };

    const response = await axios.post(webhookUrl, payload, {
      maxRedirects: 5,
      timeout: 30000
    });

    console.log(`[GOOGLE SHEET] Lead #${lead.id} successfully synced to "${sheetName}".`);
    return { success: true, data: response.data, sheet: sheetName };
  } catch (error) {
    console.error(`[GOOGLE SHEET] Failed to sync lead to "${sheetName}":`, error.message || error);
    return { success: false, error: error.message };
  }
};

/**
 * Appends HR Data (Channel Partner, Supplier, Career) to HR Google Sheet via Webhook.
 */
exports.appendHrDataToGoogleSheet = async (sheetName, payload = {}) => {
  const webhookUrl = process.env.GOOGLE_SHEET_HR_WEBHOOK_URL;

  if (!webhookUrl) {
    console.warn(`[GOOGLE SHEET] GOOGLE_SHEET_HR_WEBHOOK_URL not configured in .env, skipping live sync.`);
    return { success: false, message: "HR Webhook URL not configured" };
  }

  try {
    const dataToSend = {
      sheetName,
      ...payload
    };

    const response = await axios.post(webhookUrl, dataToSend, {
      maxRedirects: 5,
      timeout: 30000
    });

    console.log(`[GOOGLE SHEET] HR Record #${payload.id || ""} successfully synced to "${sheetName}".`);
    return { success: true, data: response.data, sheet: sheetName };
  } catch (error) {
    console.error(`[GOOGLE SHEET] Failed to sync HR record to "${sheetName}":`, error.message || error);
    return { success: false, error: error.message };
  }
};

/**
 * Appends Newsletter Subscriber to Sales Google Sheet ("Subscribe to Newsletter" tab).
 */
exports.appendNewsletterSubscriberToGoogleSheet = async (
  subscription,
  sheetName = "Subscribe to Newsletter"
) => {
  const webhookUrl = process.env.GOOGLE_SHEET_SALES_WEBHOOK_URL || process.env.GOOGLE_SHEET_WEBHOOK_URL;

  if (!webhookUrl) {
    console.warn(`[GOOGLE SHEET] Sales Webhook URL not configured in .env, skipping newsletter sync.`);
    return { success: false, message: "Sales Webhook URL not configured" };
  }

  try {
    const payload = {
      sheetName,
      "ID": subscription.id,
      "Email": subscription.email || ""
    };

    const response = await axios.post(webhookUrl, payload, {
      maxRedirects: 5,
      timeout: 30000
    });

    console.log(`[GOOGLE SHEET] Newsletter subscriber #${subscription.id} synced to "${sheetName}".`);
    return { success: true, data: response.data, sheet: sheetName };
  } catch (error) {
    console.error(`[GOOGLE SHEET] Failed to sync newsletter subscriber to "${sheetName}":`, error.message || error);
    return { success: false, error: error.message };
  }
};

/**
 * Appends Website Form Lead to Sales Google Sheet ("Website Form Leads" tab).
 */
exports.appendWebsiteFormLeadToGoogleSheet = async (
  lead,
  sourceOfForm = "Contact Us / Enquiry Form",
  sheetName = "Website Form Leads"
) => {
  const webhookUrl = process.env.GOOGLE_SHEET_SALES_WEBHOOK_URL || process.env.GOOGLE_SHEET_WEBHOOK_URL;

  if (!webhookUrl) {
    console.warn(`[GOOGLE SHEET] Sales Webhook URL not configured in .env, skipping Website Form Leads sync.`);
    return { success: false, message: "Sales Webhook URL not configured" };
  }

  try {
    const payload = {
      sheetName,
      "ID": lead.id,
      "Full Name": lead.fullName || "",
      "Email": lead.email || "",
      "Mobile Number": lead.mobileNumber || "",
      "Source of Form": sourceOfForm
    };

    const response = await axios.post(webhookUrl, payload, {
      maxRedirects: 5,
      timeout: 30000
    });

    console.log(`[GOOGLE SHEET] Lead #${lead.id} (${sourceOfForm}) synced to "${sheetName}".`);
    return { success: true, data: response.data, sheet: sheetName };
  } catch (error) {
    console.error(`[GOOGLE SHEET] Failed to sync lead to "${sheetName}":`, error.message || error);
    return { success: false, error: error.message };
  }
};
