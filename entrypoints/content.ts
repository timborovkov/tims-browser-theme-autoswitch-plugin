/**
 * Page theming is registered at runtime once the apply pipeline exists.
 * Until then this script is not injected into sites.
 */
export default defineContentScript({
  matches: ['*://*/*'],
  runAt: 'document_start',
  registration: 'runtime',
  main() {
    return;
  },
});
