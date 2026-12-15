import * as React from "react";
import { Button, Link, Section, Text } from "react-email";

import { EmailLayout, NoticeBox } from "@/emails/components/email-layout";

const COLORS = {
  brand700: "#6e25d9",
  brand950: "#301064",
  ink700: "#403f44",
  white: "#ffffff",
} as const;

export type ResetPasswordEmailProps = {
  name?: string | null;
  email: string;
  resetUrl: string;
};

/**
 * Password reset email for Payload admin accounts, rendered with react-email.
 */
export function ResetPasswordEmail({
  name,
  email,
  resetUrl,
}: ResetPasswordEmailProps) {
  const greetingName = name?.trim() || email;

  return (
    <EmailLayout
      preview="Reset your Purple Project password"
      category="Account security"
      headingLead="Reset your"
      headingAccent="password."
    >
      <Text style={styles.paragraph}>Hi {greetingName},</Text>
      <Text style={styles.paragraph}>
        We received a request to reset the password for your Purple Project
        admin account ({email}). Click the button below to choose a new
        password.
      </Text>
      <Section style={styles.buttonSection}>
        <Button href={resetUrl} style={styles.button}>
          Reset password
        </Button>
      </Section>
      <Text style={styles.fallbackLabel}>
        If the button does not work, copy and paste this link into your
        browser:
      </Text>
      <Text style={styles.url}>
        <Link href={resetUrl} style={styles.urlLink}>
          {resetUrl}
        </Link>
      </Text>
      <NoticeBox
        title="Link expires in 1 hour"
        body="For your security, this link can only be used once. If you did not request a password reset, you can ignore this email and your password will stay the same."
      />
    </EmailLayout>
  );
}

const styles = {
  paragraph: {
    color: COLORS.ink700,
    fontSize: "15px",
    lineHeight: "1.65",
    margin: "0 0 14px 0",
  },
  buttonSection: {
    margin: "22px 0",
  },
  button: {
    backgroundColor: COLORS.brand700,
    borderRadius: "0px",
    color: COLORS.white,
    display: "inline-block",
    fontSize: "14px",
    fontWeight: "700",
    letterSpacing: "0.04em",
    padding: "12px 22px",
    textDecoration: "none",
  },
  fallbackLabel: {
    color: COLORS.ink700,
    fontSize: "13px",
    lineHeight: "1.5",
    margin: "0 0 4px 0",
  },
  url: {
    margin: "0 0 20px 0",
    wordBreak: "break-all" as const,
  },
  urlLink: {
    color: COLORS.brand700,
    fontSize: "13px",
    textDecoration: "underline",
  },
} as const;

export default ResetPasswordEmail;
