export const isWatatek = () => {
  if (typeof window === 'undefined') return false
  return document.referrer.includes('dify.ai')
}
