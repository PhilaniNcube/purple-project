/**
 * Canonical production origin used for links in Payload's system emails
 * (such as admin password resets). Kept fixed rather than env-driven so
 * reset links always point at the live site.
 */
export const PRODUCTION_SITE_URL = "https://www.purpleproject.co.za";
