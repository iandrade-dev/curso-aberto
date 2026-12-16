CREATE TABLE IF NOT EXISTS course.google_accounts (
    subject text PRIMARY KEY CHECK (length(subject) BETWEEN 1 AND 255),
    account_id uuid NOT NULL UNIQUE REFERENCES course.accounts(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS course.google_nonces (
    nonce_hash bytea PRIMARY KEY CHECK (octet_length(nonce_hash) = 32),
    expires_at timestamptz NOT NULL
);
