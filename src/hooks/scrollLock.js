// Page scroll lock shared by every modal dialog. A counter, so closing one dialog while another
// is still open (the privacy notice opened from the contact form) does not unlock the page early.
let locks = 0

export function lockScroll() {
  locks += 1
  document.documentElement.style.overflow = 'hidden'
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1)
  if (locks === 0) document.documentElement.style.overflow = ''
}
