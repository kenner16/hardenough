function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function welcomeEmailHtml(input: { name: string; appUrl: string }) {
  const name = escapeHtml(input.name);
  const appUrl = escapeHtml(input.appUrl);
  return `<!doctype html>
<html>
  <body style="font-family:Segoe UI,Helvetica,Arial,sans-serif;color:#1f2937;line-height:1.5;">
    <p>Hi ${name},</p>
    <p>Your HardEnough account is ready. Open your dashboard to see assigned tests.</p>
    <p><a href="${appUrl}/login" style="color:#0f766e;">Log in</a></p>
    <p style="color:#6b7280;font-size:13px;">— HardEnough</p>
  </body>
</html>`;
}

export function welcomeEmailText(input: { name: string; appUrl: string }) {
  return `Hi ${input.name},

Your HardEnough account is ready. Open your dashboard to see assigned tests.

Log in: ${input.appUrl}/login

— HardEnough`;
}

export function inviteEmailHtml(input: {
  groupName: string;
  registerUrl: string;
  invitedBy?: string;
}) {
  const groupName = escapeHtml(input.groupName);
  const registerUrl = escapeHtml(input.registerUrl);
  const by = input.invitedBy
    ? `<p>${escapeHtml(input.invitedBy)} invited you to join <strong>${groupName}</strong> on HardEnough.</p>`
    : `<p>You are invited to join <strong>${groupName}</strong> on HardEnough.</p>`;
  return `<!doctype html>
<html>
  <body style="font-family:Segoe UI,Helvetica,Arial,sans-serif;color:#1f2937;line-height:1.5;">
    ${by}
    <p><a href="${registerUrl}" style="display:inline-block;background:#0f766e;color:#fff;text-decoration:none;padding:10px 16px;border-radius:6px;font-weight:600;">Sign up</a></p>
    <p style="color:#6b7280;font-size:13px;">Or paste this link:<br>${registerUrl}</p>
  </body>
</html>`;
}

export function inviteEmailText(input: {
  groupName: string;
  registerUrl: string;
  invitedBy?: string;
}) {
  const lead = input.invitedBy
    ? `${input.invitedBy} invited you to join ${input.groupName} on HardEnough.`
    : `You are invited to join ${input.groupName} on HardEnough.`;
  return `${lead}

Sign up: ${input.registerUrl}

— HardEnough`;
}

export function passwordResetEmailHtml(input: {
  name: string;
  resetUrl: string;
}) {
  const name = escapeHtml(input.name);
  const resetUrl = escapeHtml(input.resetUrl);
  return `<!doctype html>
<html>
  <body style="font-family:Segoe UI,Helvetica,Arial,sans-serif;color:#1f2937;line-height:1.5;">
    <p>Hi ${name},</p>
    <p>An administrator started a password reset for your HardEnough account. The link works once and expires in 24 hours.</p>
    <p><a href="${resetUrl}" style="display:inline-block;background:#0f766e;color:#fff;text-decoration:none;padding:10px 16px;border-radius:6px;font-weight:600;">Set a new password</a></p>
    <p style="color:#6b7280;font-size:13px;">Or paste this link:<br>${resetUrl}</p>
    <p style="color:#6b7280;font-size:13px;">If you did not expect this, you can ignore this email.</p>
  </body>
</html>`;
}

export function passwordResetEmailText(input: {
  name: string;
  resetUrl: string;
}) {
  return `Hi ${input.name},

An administrator started a password reset for your HardEnough account. The link works once and expires in 24 hours.

Set a new password: ${input.resetUrl}

If you did not expect this, you can ignore this email.

— HardEnough`;
}

export function accountCreatedEmailHtml(input: {
  name: string;
  createdBy: string;
  signInUrl: string;
}) {
  const name = escapeHtml(input.name);
  const createdBy = escapeHtml(input.createdBy);
  const signInUrl = escapeHtml(input.signInUrl);
  return `<!doctype html>
<html>
  <body style="font-family:Segoe UI,Helvetica,Arial,sans-serif;color:#1f2937;line-height:1.5;">
    <p>Hi ${name},</p>
    <p>${createdBy} created a HardEnough account for you. Use the link below to choose your password. The link works once and expires in 7 days.</p>
    <p><a href="${signInUrl}" style="display:inline-block;background:#0f766e;color:#fff;text-decoration:none;padding:10px 16px;border-radius:6px;font-weight:600;">Set your password</a></p>
    <p style="color:#6b7280;font-size:13px;">Or paste this link:<br>${signInUrl}</p>
    <p style="color:#6b7280;font-size:13px;">If you did not expect this, you can ignore this email.</p>
  </body>
</html>`;
}

export function accountCreatedEmailText(input: {
  name: string;
  createdBy: string;
  signInUrl: string;
}) {
  return `Hi ${input.name},

${input.createdBy} created a HardEnough account for you. Use the link below to choose your password. The link works once and expires in 7 days.

Set your password: ${input.signInUrl}

If you did not expect this, you can ignore this email.

— HardEnough`;
}
