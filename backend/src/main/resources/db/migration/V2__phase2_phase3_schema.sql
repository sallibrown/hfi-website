-- =========================================================
-- PHASE 2: Youth Community
-- =========================================================

CREATE TABLE learning_paths (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    topic_id BIGINT REFERENCES health_topics(id),
    display_order INT NOT NULL DEFAULT 0
);

CREATE TABLE learning_path_articles (
    learning_path_id BIGINT NOT NULL REFERENCES learning_paths(id) ON DELETE CASCADE,
    article_id BIGINT NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
    display_order INT NOT NULL DEFAULT 0,
    PRIMARY KEY (learning_path_id, article_id)
);

CREATE TABLE quizzes (
    id BIGSERIAL PRIMARY KEY,
    topic_id BIGINT REFERENCES health_topics(id),
    title VARCHAR(200) NOT NULL,
    description TEXT,
    passing_score_pct INT NOT NULL DEFAULT 70,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE quiz_questions (
    id BIGSERIAL PRIMARY KEY,
    quiz_id BIGINT NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    options JSONB NOT NULL, -- [{"key":"A","text":"..."}]
    correct_option VARCHAR(5) NOT NULL,
    display_order INT NOT NULL DEFAULT 0
);

CREATE TABLE quiz_attempts (
    id BIGSERIAL PRIMARY KEY,
    quiz_id BIGINT NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    score_pct INT NOT NULL,
    passed BOOLEAN NOT NULL,
    attempted_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE certificates (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    learning_path_id BIGINT REFERENCES learning_paths(id),
    quiz_id BIGINT REFERENCES quizzes(id),
    certificate_code VARCHAR(50) NOT NULL UNIQUE,
    issued_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE user_progress (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    article_id BIGINT NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    completed_at TIMESTAMPTZ,
    UNIQUE(user_id, article_id)
);

CREATE TABLE forum_threads (
    id BIGSERIAL PRIMARY KEY,
    topic_id BIGINT REFERENCES health_topics(id),
    title VARCHAR(250) NOT NULL,
    created_by BIGINT NOT NULL REFERENCES users(id),
    is_locked BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE forum_posts (
    id BIGSERIAL PRIMARY KEY,
    thread_id BIGINT NOT NULL REFERENCES forum_threads(id) ON DELETE CASCADE,
    author_id BIGINT NOT NULL REFERENCES users(id),
    body TEXT NOT NULL,
    approved BOOLEAN NOT NULL DEFAULT TRUE, -- moderated: flip to FALSE if flagged
    flagged BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_forum_posts_thread ON forum_posts(thread_id);

-- =========================================================
-- PHASE 2: AI Health Assistant
-- =========================================================

CREATE TABLE ai_assistant_conversations (
    id BIGSERIAL PRIMARY KEY,
    anonymized_session_id VARCHAR(100) NOT NULL,
    user_id BIGINT REFERENCES users(id),
    started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    escalated_to_ask_hfi BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE ai_assistant_messages (
    id BIGSERIAL PRIMARY KEY,
    conversation_id BIGINT NOT NULL REFERENCES ai_assistant_conversations(id) ON DELETE CASCADE,
    role VARCHAR(20) NOT NULL, -- USER, ASSISTANT
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =========================================================
-- PHASE 2: Media Centre
-- =========================================================

CREATE TABLE media_items (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(250) NOT NULL,
    media_type VARCHAR(30) NOT NULL, -- PHOTO, VIDEO, PODCAST, PRESS_RELEASE, NEWSLETTER, ANNUAL_REPORT, PUBLICATION
    campaign_or_event VARCHAR(200),
    url VARCHAR(500) NOT NULL,
    thumbnail_url VARCHAR(500),
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =========================================================
-- PHASE 2: Impact Dashboard
-- =========================================================

CREATE TABLE impact_metrics (
    id BIGSERIAL PRIMARY KEY,
    metric_key VARCHAR(80) NOT NULL, -- YOUNG_PEOPLE_REACHED, OUTREACH_PROGRAMS, VOLUNTEERS_ENGAGED, PARTNERSHIPS, PROJECTS_COMPLETED
    metric_value BIGINT NOT NULL,
    period_year INT NOT NULL,
    period_month INT,
    program_area VARCHAR(150),
    updated_by BIGINT REFERENCES users(id),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE impact_locations (
    id BIGSERIAL PRIMARY KEY,
    program_name VARCHAR(200) NOT NULL,
    region_name VARCHAR(150) NOT NULL,
    latitude NUMERIC(9,6) NOT NULL,
    longitude NUMERIC(9,6) NOT NULL,
    description VARCHAR(500)
);

CREATE INDEX idx_impact_metrics_period ON impact_metrics(period_year, period_month);

-- =========================================================
-- PHASE 3: Multilingual content support (scaffolding)
-- =========================================================

CREATE TABLE supported_languages (
    code VARCHAR(10) PRIMARY KEY, -- e.g. en, mnk, wo, ff
    name VARCHAR(80) NOT NULL,
    active BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE article_translations (
    id BIGSERIAL PRIMARY KEY,
    article_id BIGINT NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
    language_code VARCHAR(10) NOT NULL REFERENCES supported_languages(code),
    title VARCHAR(250) NOT NULL,
    body TEXT NOT NULL,
    UNIQUE(article_id, language_code)
);

INSERT INTO supported_languages (code, name, active) VALUES
    ('en', 'English', TRUE),
    ('mnk', 'Mandinka', FALSE),
    ('wo', 'Wolof', FALSE),
    ('ff', 'Fula', FALSE);
