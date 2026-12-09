CREATE TABLE projects (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name            varchar(100) NOT NULL CHECK (length(btrim(name)) > 0),
  team_name       varchar(100) NOT NULL CHECK (length(btrim(team_name)) > 0),
  programme       varchar(100) NOT NULL CHECK (length(btrim(programme)) > 0),
  year            smallint     NOT NULL CHECK (year BETWEEN 2000 AND 2100),
  description     varchar(500) NOT NULL CHECK (length(btrim(description)) > 0),
  github_url      text,
  live_url        text,
  app_file_key    text,
  cover_image_key text NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT has_link_or_file CHECK (
    github_url IS NOT NULL OR live_url IS NOT NULL OR app_file_key IS NOT NULL
  )
);

CREATE TABLE project_images (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id  uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  storage_key text NOT NULL,
  position    smallint NOT NULL CHECK (position BETWEEN 1 AND 4),
  UNIQUE (project_id, position)
);

CREATE TABLE team_members (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  full_name  varchar(100) NOT NULL CHECK (length(btrim(full_name)) > 0),
  email      varchar(254) NOT NULL,
  phone      varchar(30)  NOT NULL,
  whatsapp   varchar(30)  NOT NULL,
  role       text NOT NULL CHECK (role IN ('designer', 'developer', 'team_lead'))
);

CREATE INDEX projects_created_at_idx ON projects (created_at DESC);
CREATE INDEX projects_year_idx ON projects (year);
CREATE INDEX projects_programme_lower_idx ON projects (lower(programme));
CREATE INDEX project_images_project_id_idx ON project_images (project_id);
CREATE INDEX team_members_project_id_idx ON team_members (project_id);