-- Run this once in the Supabase SQL editor before seeding.

CREATE TABLE IF NOT EXISTS templates (
  id              TEXT        PRIMARY KEY,
  name            TEXT        NOT NULL,
  description     TEXT,
  icon            TEXT,
  layout          JSONB       NOT NULL,
  config_schema   JSONB       NOT NULL,
  default_config  JSONB       NOT NULL,
  editable_fields JSONB,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
