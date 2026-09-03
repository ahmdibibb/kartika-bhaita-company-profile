import type { Access } from 'payload'

export const adminOnly: Access = ({ req }) => Boolean(req.user)

export const createFirstAdminOnly: Access = async ({ req }) => {
  const result = await req.payload.count({
    collection: 'admins',
    overrideAccess: true
  })

  return result.totalDocs === 0
}

export const publicRead: Access = () => true

export const publicApprovedAssetRead: Access = ({ req }) => {
  if (req.user) {
    return true
  }

  return {
    usagePermission: {
      equals: 'approved'
    }
  }
}

export const publicReadPublished: Access = ({ req }) => {
  if (req.user) {
    return true
  }

  return {
    _status: {
      equals: 'published'
    }
  }
}

export const noDirectCreate: Access = () => false
export const noDelete: Access = () => false
