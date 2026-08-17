import { defineConfig } from 'wxt';

export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  manifest: {
    name: "Tim's Browser Theme Autoswitch",
    description:
      'Pick System, Dark, or Light once. Use each site’s real theme when it has one, and optionally generate a theme when it does not.',
    permissions: ['storage', 'activeTab'],
  },
});
