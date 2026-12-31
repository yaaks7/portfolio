/** The address of a version in its page: "2.1.0" gives "v2-1-0". Alone in its file, so that `vite.config.ts` can read it. */
export const releaseId = (version: string) => `v${version.replace(/^v(?=\d)/i, '').replace(/[^\p{L}\d]+/gu, '-')}`
