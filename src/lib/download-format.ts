import { downloadTypeLabels, type DownloadType } from '@/lib/download-types'

const MIME_TYPE_LABELS: Record<string, string> = {
  'application/pdf': 'PDF',
  'application/msword': 'DOC',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
  'application/vnd.ms-excel': 'XLS',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'XLSX',
  'application/vnd.ms-powerpoint': 'PPT',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'PPTX',
  'application/zip': 'ZIP',
  'text/csv': 'CSV',
  'image/png': 'PNG',
  'image/jpeg': 'JPG',
  'image/webp': 'WEBP',
}

export const labelForDownloadType = (value?: null | DownloadType): string =>
  value ? downloadTypeLabels[value] : 'Document'

export const formatFileSize = (bytes?: null | number): null | string => {
  if (!bytes || bytes <= 0) return null
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export const fileExtensionLabel = (
  file?: null | { filename?: null | string; mimeType?: null | string },
): string => {
  const filename = file?.filename?.trim()
  if (filename) {
    const dotIndex = filename.lastIndexOf('.')
    if (dotIndex > 0 && dotIndex < filename.length - 1) {
      const ext = filename.slice(dotIndex + 1).trim().toUpperCase()
      if (ext.length > 0 && ext.length <= 6) return ext
    }
  }

  const mime = file?.mimeType?.toLowerCase().trim()
  if (mime && mime in MIME_TYPE_LABELS) {
    return MIME_TYPE_LABELS[mime]
  }

  return 'FILE'
}
