CREATE SCHEMA IF NOT EXISTS course;

CREATE TABLE IF NOT EXISTS course.accounts (
    id uuid PRIMARY KEY,
    username text NOT NULL UNIQUE CHECK (username ~ '^[a-z0-9_-]{3,30}$'),
    password_hash bytea NOT NULL CHECK (octet_length(password_hash) = 80),
    role text NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS course.sessions (
    token_hash bytea PRIMARY KEY CHECK (octet_length(token_hash) = 32),
    account_id uuid NOT NULL REFERENCES course.accounts(id) ON DELETE CASCADE,
    expires_at timestamptz NOT NULL
);

CREATE INDEX IF NOT EXISTS course_sessions_expires_at ON course.sessions (expires_at);
CREATE INDEX IF NOT EXISTS course_sessions_account_id ON course.sessions (account_id);

CREATE TABLE IF NOT EXISTS course.completions (
    account_id uuid NOT NULL REFERENCES course.accounts(id) ON DELETE CASCADE,
    lesson_id text NOT NULL CHECK (length(lesson_id) BETWEEN 1 AND 100),
    coin_reward integer NOT NULL CHECK (coin_reward >= 0),
    completed_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (account_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS course.purchases (
    account_id uuid NOT NULL REFERENCES course.accounts(id) ON DELETE CASCADE,
    item_id text NOT NULL,
    price integer NOT NULL CHECK (price > 0),
    purchased_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (account_id, item_id)
);

CREATE TABLE IF NOT EXISTS course.feira_mistakes (
    account_id uuid NOT NULL REFERENCES course.accounts(id) ON DELETE CASCADE,
    attempt_id uuid NOT NULL,
    confirmed_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (account_id, attempt_id)
);

CREATE INDEX IF NOT EXISTS course_feira_active_mistakes
    ON course.feira_mistakes (account_id, confirmed_at);
