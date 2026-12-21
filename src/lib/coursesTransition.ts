/** Fired by the home button while on the Courses page, so the page can shrink away before leaving. */
export const COURSES_CLOSE_EVENT = "courses:close";

/** Point (in page coordinates) the Courses page grows from and shrinks into: the visible Courses button. */
export function coursesButtonOrigin(): { x: number; y: number } {
  const buttons = Array.from(document.querySelectorAll<HTMLElement>("[data-courses-button]"));
  const button = buttons.find((el) => el.getClientRects().length > 0);
  if (button) {
    const rect = button.getBoundingClientRect();
    return { x: rect.left + rect.width / 2 + window.scrollX, y: rect.top + rect.height / 2 + window.scrollY };
  }
  // Small screens: the button sits in the closed menu, at the top right.
  return { x: window.innerWidth - 36 + window.scrollX, y: 36 + window.scrollY };
}
