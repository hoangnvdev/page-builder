import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';
import {
  businessProConfig,
  comicSplashConfig,
  futuristicTechConfig,
  refinedClassicConfig,
} from '@page-builder/templates/configs';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY,
);

const configs = [businessProConfig, comicSplashConfig, futuristicTechConfig, refinedClassicConfig];

const rows = configs.map((c) => ({
  id: c.id,
  name: c.name,
  description: c.description ?? null,
  icon: c.icon ?? null,
  layout: c.layout,
  config_schema: c.configSchema,
  default_config: c.defaultConfig,
  editable_fields: c.editableFields ?? null,
}));

const { error } = await supabase
  .from('templates')
  .upsert(rows, { onConflict: 'id' });

if (error) {
  console.error('Seed failed:', error.message);
  process.exit(1);
}

console.log(`Seeded ${rows.length} templates successfully.`);
