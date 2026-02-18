import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = 'service_j870h3k';
const EMAILJS_TEMPLATE_ID = 'template_xpgl9ie';
const EMAILJS_PUBLIC_KEY = '5z8q6QREUN6pCk5HN';

let initialized = false;
function ensureInit() {
  if (!initialized) {
    emailjs.init(EMAILJS_PUBLIC_KEY);
    initialized = true;
  }
}

/**
 * Send OTP email via EmailJS.
 * Template uses {{to_email}} and {{otp}}.
 * If production emails fail, add your site domain in EmailJS Dashboard → Account → Security → Allowed domains.
 * @param {string} toEmail - Recipient email address
 * @param {string} otp - 6-digit verification code
 * @returns {Promise<{ success: boolean, errorMessage?: string }>}
 */
export async function sendOTPEmail(toEmail, otp) {
  ensureInit();
  try {
    const templateParams = {
      to_email: toEmail,
      otp: String(otp)
    };
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );
    return { success: true };
  } catch (err) {
    const status = err?.status || err?.response?.status;
    const text = err?.text || err?.response?.text || err?.message || '';
    console.error('EmailJS send error:', status, text, err);
    let errorMessage = 'Email service error. ';
    if (status === 403) {
      errorMessage += 'This domain may not be allowed in EmailJS. Add your site domain in Dashboard → Account → Security → Allowed domains.';
    } else if (status === 429) {
      errorMessage += 'Too many requests. Please try again in a minute.';
    } else if (status === 451) {
      errorMessage += 'Request blocked. Try from a normal browser (not headless).';
    } else {
      errorMessage += 'Please try Resend code or check EmailJS dashboard.';
    }
    return { success: false, errorMessage };
  }
}
