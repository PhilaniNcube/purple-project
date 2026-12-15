/**
 * The downloadable document formats, shared by the Payload collection and the
 * public downloads UI so the two can never drift apart.
 */
export const downloadTypeOptions = [
  { label: 'Factsheet', value: 'factsheet' },
  { label: 'Guide', value: 'guide' },
  { label: 'Poster', value: 'poster' },
  { label: 'Toolkit', value: 'toolkit' },
  { label: 'Report', value: 'report' },
  { label: 'Brochure', value: 'brochure' },
  { label: 'Form', value: 'form' },
  { label: 'Other', value: 'other' },
] as const

export type DownloadType = (typeof downloadTypeOptions)[number]['value']

export const downloadTypeLabels = Object.fromEntries(
  downloadTypeOptions.map((option) => [option.value, option.label]),
) as Record<DownloadType, string>
