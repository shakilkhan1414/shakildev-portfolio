/**
 * Scroll-reveal trigger shared by every section.
 *
 * The huge top margin counts anything already above the screen as "seen", so a fast flick (or a jump link)
 * past a section can never leave it stuck invisible. The bottom margin starts the fade a little before content
 * scrolls into view, so on slow phones it has usually finished by the time it is on screen.
 */
export const revealOnce = { once: true, margin: '100000px 0px 15% 0px', amount: 0 } as const
