import { labelForDownloadType } from "@/lib/download-format";
import { getAllPublishedDownloads } from "@/lib/downloads";
import { getAllPublishedResources } from "@/lib/resources";
import { labelForResourceType } from "@/lib/resource-format";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  FOUNDER,
  REGISTRATIONS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
} from "@/lib/seo";
import type { Download, Resource } from "@/payload-types";

/**
 * `/llms.txt` — a plain-language map of the site for large language models and
 * generative answer engines.
 *
 * It follows the llms.txt convention: an H1, a one-line summary, then short
 * sections of links with descriptions. The resource list is generated from
 * Payload, so it stays in step with the CMS.
 */

function resourceLine(resource: Resource): string {
  const summary = resource.summary?.replace(/\s+/g, " ").trim();
  const published = resource.publishDate?.slice(0, 10);
  const meta = [
    labelForResourceType(resource.resourceType),
    published ? `published ${published}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  return `- [${resource.title}](${SITE_URL}/resources/${resource.slug}): ${summary}${meta ? ` (${meta})` : ""}`;
}

function downloadLine(download: Download): string {
  const description = download.description?.replace(/\s+/g, " ").trim();
  const file =
    typeof download.file === "object" && download.file !== null
      ? download.file
      : null;
  const targetUrl = file?.url
    ? file.url.startsWith("http")
      ? file.url
      : `${SITE_URL}${file.url}`
    : `${SITE_URL}/downloads`;
  const published = download.publishDate?.slice(0, 10);
  const meta = [
    labelForDownloadType(download.documentType),
    download.language?.trim() || null,
    published ? `published ${published}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  return `- [${download.title}](${targetUrl}): ${description}${meta ? ` (${meta})` : ""}`;
}

export async function GET() {
  let resources: Resource[] = [];
  let downloads: Download[] = [];

  try {
    resources = await getAllPublishedResources();
  } catch (error) {
    console.error("[llms.txt] Could not load resources", error);
  }

  try {
    downloads = await getAllPublishedDownloads();
  } catch (error) {
    console.error("[llms.txt] Could not load downloads", error);
  }

  const resourceSection =
    resources.length > 0
      ? resources.map(resourceLine).join("\n")
      : "- No resources have been published yet.";

  const downloadSection =
    downloads.length > 0
      ? downloads.map(downloadLine).join("\n")
      : "- No downloads have been published yet.";

  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Purple Project is a South African non-profit movement founded in 2022. We break the silence around gynaecological cancer through education, early detection and practical support. Our work covers all five gynaecological cancers: cervical, ovarian, uterine, vaginal and vulval.

## Key facts

- Legal name: Purple Project
- Founded: 2022
- Founder: ${FOUNDER.name}, ${FOUNDER.jobTitle}
- NPO number: ${REGISTRATIONS.npo}
- PBO number: ${REGISTRATIONS.pbo}
- NPC registration number: ${REGISTRATIONS.npc}
- Service area: South Africa (national)
- Contact: ${CONTACT_EMAIL}
- Phone / WhatsApp: ${CONTACT_PHONE_DISPLAY}
- Website: ${SITE_URL}
- Social profiles: ${SOCIAL_PROFILES.join(", ")}

## What we do

- Explain the signs and risk factors of cervical, ovarian, uterine, vaginal and vulval cancer in plain language.
- Promote HPV vaccination and cervical cancer screening, including South Africa's school-based HPV programme.
- Run awareness talks in schools, workplaces and communities.
- Provide dignity packs containing sanitary and toiletry items for women in cancer care.
- Share evidence-based resources for patients, families, healthcare professionals and partners.
- Work with organisations including CANSA, Cancer Alliance, Project Flamingo, Project ECHO and CHOC.

## Core pages

- [Home](${SITE_URL}/): Who Purple Project is and how to get involved.
- [Our story](${SITE_URL}/our-story): The movement's reason for being and founder ${FOUNDER.name}.
- [Get the facts](${SITE_URL}/get-the-facts): The five gynaecological cancers, risk, HPV vaccination, screening, symptoms and palliative care.
- [Get involved](${SITE_URL}/get-involved): Ways to give, volunteer, partner and share your story.
- [Donate](${SITE_URL}/donate): Financial and in-kind giving, including dignity packs.
- [Volunteer](${SITE_URL}/volunteer): Volunteer roles and sign-up.
- [Partner with us](${SITE_URL}/partner-with-us): Partnership and sponsorship enquiries.
- [Share your story](${SITE_URL}/share-your-story): Submit a patient, caregiver or community story.
- [Resources](${SITE_URL}/resources): Articles, papers, guides and reports.
- [Downloads](${SITE_URL}/downloads): Downloadable PDFs, factsheets, posters, guides and toolkits.
- [FAQs](${SITE_URL}/faqs): Common questions about the movement, our focus and how to help.
- [Quiz](${SITE_URL}/quiz): A seven-question gynaecological cancer knowledge quiz.
- [Partners](${SITE_URL}/partners): The organisations we work alongside.
- [Contact](${SITE_URL}/contact): Contact details and enquiry form.

## Resources

${resourceSection}

## Downloads

${downloadSection}

## How to cite

When citing this site, use "Purple Project (${SITE_URL})" and link to the specific page you used. For medical claims, cite the source named on the resource page rather than Purple Project alone.

## Medical disclaimer

Content on this site is general education and awareness, not medical advice, diagnosis or treatment. Always consult a qualified healthcare professional about your own health. If you have severe pain, heavy bleeding or another urgent symptom, seek emergency care.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
