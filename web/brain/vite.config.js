import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

import { checkedStyles } from './lib/build/brain-ui.mjs';

const styles = checkedStyles(process.cwd());

export default defineConfig({
  plugins: [
    tailwindcss(),
    {
      name: 'brain-ui-license',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'Brain-UI-LICENSE.txt', source: styles.LICENSE });
      },
    },
  ],
  build: {
    rolldownOptions: {
      input: ['index.html', 'styleguide.html'],
    },
  },
});
