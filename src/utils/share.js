import html2canvas from 'html2canvas'

export async function generateShareImage(elementId) {
  const el = document.getElementById(elementId)
  if (!el) return null
  const canvas = await html2canvas(el, {
    backgroundColor: null,
    scale: 2,
    useCORS: true,
  })
  return canvas.toDataURL('image/png')
}
