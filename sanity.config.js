import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import property from './app/sanity/schemas/property'

export default defineConfig({
  name: 'default',
  title: 'TP Homes',
  projectId: 'pl4aytgw',
  dataset: 'production',
  basePath: '/studio',
  plugins: [structureTool()],
  schema: {
    types: [property],
  },
})