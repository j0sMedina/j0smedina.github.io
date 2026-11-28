// The WhatsApp number is never written whole in the page: the link is put together when the
// visitor clicks, so scrapers that only read the HTML do not find it (same idea as the email).
const NUMBER_PARTS = ['506', '8907', '4048']

export function openWhatsapp(e, message) {
  e.preventDefault()
  const url = `https://wa.me/${NUMBER_PARTS.join('')}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank', 'noopener')
}
