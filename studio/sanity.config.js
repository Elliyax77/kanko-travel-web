import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas';

export default defineConfig({
  name: 'default',
  title: 'Kanko Travel CMS (観光)',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'tu_project_id_aqui',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool({
      title: 'Contenido Kanko Travel',
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
});
