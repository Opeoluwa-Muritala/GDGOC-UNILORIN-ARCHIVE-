CREATE TABLE programmes (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name       varchar(100) NOT NULL CHECK (length(btrim(name)) > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX programmes_name_lower_idx ON programmes (lower(name));

INSERT INTO programmes (name) VALUES
  ('Builders Jam'),
  ('Hackathon'),
  ('Webinar'),
  ('Training'),
  ('Workshop')
ON CONFLICT DO NOTHING;

INSERT INTO programmes (name)
SELECT DISTINCT ON (lower(programme)) programme
FROM projects
ORDER BY lower(programme), created_at DESC
ON CONFLICT DO NOTHING;