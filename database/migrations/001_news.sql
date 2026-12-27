CREATE TABLE news (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug         text NOT NULL UNIQUE,
  title        text NOT NULL,
  summary      text NOT NULL DEFAULT '',
  body         text NOT NULL DEFAULT '',
  published_at timestamptz, -- empty means draft
  created_at   timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX news_published_idx ON news (published_at DESC);

-- Supabase opens tables to its public API unless this is on. The server
-- connects as the table owner, so it is not affected.
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
