const draftOptions = {
  autosave: {
    interval: 800
  },
  localizeStatus: true
} as const

export const collectionPublishingVersions = {
  drafts: draftOptions,
  maxPerDoc: 25
} as const

export const globalPublishingVersions = {
  drafts: draftOptions,
  max: 25
} as const
