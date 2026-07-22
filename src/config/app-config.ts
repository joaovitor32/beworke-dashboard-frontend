export const APP_NAME = 'Template';

export const appConfig = {
  appName: APP_NAME,
  /** Auth JWT — presence gates private routes in middleware. */
  token: `${APP_NAME}-token`,
  /**
   * App profile (ROOT | PARTNER) — set on login/session restore.
   * Middleware uses it to block ROOT-only paths before the page loads.
   */
  profile: `${APP_NAME}-profile`,
};
