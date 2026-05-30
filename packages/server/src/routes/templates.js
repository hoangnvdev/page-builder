import { Router } from 'express';
import db from '../db.js';

const router = Router();

function toResponse(row) {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    icon: row.icon,
    layout: row.layout,
    configSchema: row.config_schema,
    defaultConfig: row.default_config,
    editableFields: row.editable_fields,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// GET /api/templates — lightweight list
router.get('/', async (_req, res, next) => {
  try {
    const { data, error } = await db
      .from('templates')
      .select('id, name, description, icon, layout')
      .order('created_at', { ascending: true });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
});

// GET /api/templates/:id — full config
router.get('/:id', async (req, res, next) => {
  try {
    const { data, error } = await db
      .from('templates')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error?.code === 'PGRST116') return res.status(404).json({ error: 'Template not found' });
    if (error) throw error;
    res.json(toResponse(data));
  } catch (err) {
    next(err);
  }
});

// POST /api/templates — create
router.post('/', async (req, res, next) => {
  try {
    const { id, name, description, icon, layout, configSchema, defaultConfig, editableFields } = req.body;

    if (!id || !name || !layout || !configSchema || !defaultConfig) {
      return res.status(400).json({ error: 'id, name, layout, configSchema, and defaultConfig are required' });
    }

    const { data, error } = await db
      .from('templates')
      .insert({
        id,
        name,
        description: description ?? null,
        icon: icon ?? null,
        layout,
        config_schema: configSchema,
        default_config: defaultConfig,
        editable_fields: editableFields ?? null,
      })
      .select('*')
      .single();

    if (error?.code === '23505') return res.status(409).json({ error: `Template with id "${id}" already exists` });
    if (error) throw error;
    res.status(201).json(toResponse(data));
  } catch (err) {
    next(err);
  }
});

// PUT /api/templates/:id — update
router.put('/:id', async (req, res, next) => {
  try {
    const { name, description, icon, layout, configSchema, defaultConfig, editableFields } = req.body;

    const { data, error } = await db
      .from('templates')
      .update({
        name,
        description: description ?? null,
        icon: icon ?? null,
        layout,
        config_schema: configSchema,
        default_config: defaultConfig,
        editable_fields: editableFields ?? null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', req.params.id)
      .select('*')
      .single();

    if (error?.code === 'PGRST116') return res.status(404).json({ error: 'Template not found' });
    if (error) throw error;
    res.json(toResponse(data));
  } catch (err) {
    next(err);
  }
});

// DELETE /api/templates/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const { error, count } = await db
      .from('templates')
      .delete({ count: 'exact' })
      .eq('id', req.params.id);

    if (error) throw error;
    if (count === 0) return res.status(404).json({ error: 'Template not found' });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
