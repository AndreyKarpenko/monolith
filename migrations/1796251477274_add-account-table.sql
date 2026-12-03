-- Up Migration
CREATE TABLE accounts (
   id SERIAL PRIMARY KEY,
   email VARCHAR(255) UNIQUE NOT NULL,
   created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
   updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- Down Migration
DROP TABLE IF EXISTS accounts;
