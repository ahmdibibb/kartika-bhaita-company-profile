import { revalidatePath } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook
} from 'payload'

function revalidatePublicLayout(): void {
  try {
    // Revalidate the layout (wraps all pages)
    revalidatePath('/', 'layout')
    // Also explicitly revalidate key public pages
    revalidatePath('/', 'page')
    revalidatePath('/projects', 'page')
    revalidatePath('/services', 'page')
    revalidatePath('/contact', 'page')
    revalidatePath('/about', 'page')
    revalidatePath('/about/structure', 'page')
    revalidatePath('/certifications', 'page')
    revalidatePath('/awards', 'page')
  } catch {
    // Next.js 16 throws when revalidatePath is called during render
    // (e.g. when Payload admin panel renders a create/edit page that
    // triggers an afterChange hook during SSR). This is safe to ignore
    // because the public pages will be revalidated on the next actual
    // data mutation via the API.
  }
}

export const revalidateCollectionAfterChange: CollectionAfterChangeHook = ({ doc }) => {
  revalidatePublicLayout()
  return doc
}

export const revalidateCollectionAfterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  revalidatePublicLayout()
  return doc
}

export const revalidateGlobalAfterChange: GlobalAfterChangeHook = ({ doc }) => {
  revalidatePublicLayout()
  return doc
}
