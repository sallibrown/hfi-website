-- =========================================================
-- V1: Core auth / users / roles
-- =========================================================

CREATE TABLE roles (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE  -- ROLE_ADMIN, ROLE_EDITOR, ROLE_HEALTH_REVIEWER, ROLE_STAFF, ROLE_YOUTH, ROLE_DONOR
);

CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(180) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    is_minor BOOLEAN NOT NULL DEFAULT FALSE,
    parental_consent_given BOOLEAN NOT NULL DEFAULT FALSE,
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE user_roles (
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id BIGINT NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

CREATE INDEX idx_users_email ON users(email);

-- =========================================================
-- Health Learning Hub
-- =========================================================

CREATE TABLE health_topics (
    id BIGSERIAL PRIMARY KEY,
    slug VARCHAR(120) NOT NULL UNIQUE,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    icon VARCHAR(100),
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE articles (
    id BIGSERIAL PRIMARY KEY,
    topic_id BIGINT NOT NULL REFERENCES health_topics(id) ON DELETE CASCADE,
    slug VARCHAR(180) NOT NULL UNIQUE,
    title VARCHAR(250) NOT NULL,
    summary VARCHAR(500),
    body TEXT NOT NULL,
    cover_image_url VARCHAR(500),
    video_url VARCHAR(500),
    status VARCHAR(30) NOT NULL DEFAULT 'DRAFT', -- DRAFT, IN_REVIEW, PUBLISHED
    author_id BIGINT REFERENCES users(id),
    reviewed_by BIGINT REFERENCES users(id),
    reviewed_at TIMESTAMPTZ,
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE article_tags (
    article_id BIGINT NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
    tag VARCHAR(80) NOT NULL,
    PRIMARY KEY (article_id, tag)
);

CREATE TABLE article_resources (
    id BIGSERIAL PRIMARY KEY,
    article_id BIGINT NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
    title VARCHAR(250) NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    file_type VARCHAR(30) -- PDF, INFOGRAPHIC, DOC
);

CREATE TABLE article_faqs (
    id BIGSERIAL PRIMARY KEY,
    article_id BIGINT NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
    question VARCHAR(500) NOT NULL,
    answer TEXT NOT NULL,
    display_order INT NOT NULL DEFAULT 0
);

CREATE TABLE myth_facts (
    id BIGSERIAL PRIMARY KEY,
    topic_id BIGINT NOT NULL REFERENCES health_topics(id) ON DELETE CASCADE,
    statement VARCHAR(500) NOT NULL,
    is_myth BOOLEAN NOT NULL,
    explanation TEXT NOT NULL,
    display_order INT NOT NULL DEFAULT 0
);

CREATE INDEX idx_articles_topic ON articles(topic_id);
CREATE INDEX idx_articles_status ON articles(status);

-- =========================================================
-- Ask HFI (Anonymous Q&A)
-- =========================================================

CREATE TABLE ask_questions (
    id BIGSERIAL PRIMARY KEY,
    question TEXT NOT NULL,
    contact_email VARCHAR(180),
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING', -- PENDING, ANSWERED, REJECTED, SPAM
    answer TEXT,
    answered_by BIGINT REFERENCES users(id),
    answered_at TIMESTAMPTZ,
    consent_to_publish BOOLEAN NOT NULL DEFAULT FALSE,
    is_published BOOLEAN NOT NULL DEFAULT FALSE,
    topic_id BIGINT REFERENCES health_topics(id),
    submitted_ip VARCHAR(64),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_ask_status ON ask_questions(status);
CREATE INDEX idx_ask_published ON ask_questions(is_published);

-- =========================================================
-- Events
-- =========================================================

CREATE TABLE events (
    id BIGSERIAL PRIMARY KEY,
    slug VARCHAR(180) NOT NULL UNIQUE,
    title VARCHAR(250) NOT NULL,
    description TEXT NOT NULL,
    event_type VARCHAR(50), -- CONFERENCE, HEALTH_TALK, OUTREACH, WORKSHOP, TRAINING, WEBINAR, CAMPAIGN
    start_datetime TIMESTAMPTZ NOT NULL,
    end_datetime TIMESTAMPTZ,
    is_online BOOLEAN NOT NULL DEFAULT FALSE,
    venue_or_link VARCHAR(500),
    organizer_name VARCHAR(200),
    cover_image_url VARCHAR(500),
    capacity INT,
    status VARCHAR(30) NOT NULL DEFAULT 'UPCOMING', -- UPCOMING, PAST, CANCELLED
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE event_registrations (
    id BIGSERIAL PRIMARY KEY,
    event_id BIGINT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(180) NOT NULL,
    phone VARCHAR(40),
    status VARCHAR(30) NOT NULL DEFAULT 'CONFIRMED', -- CONFIRMED, WAITLISTED, CANCELLED
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_events_start ON events(start_datetime);
CREATE INDEX idx_event_reg_event ON event_registrations(event_id);

-- =========================================================
-- Volunteer Portal + Internships (Phase 2, table ready now)
-- =========================================================

CREATE TABLE volunteer_applications (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(180) NOT NULL,
    phone VARCHAR(40),
    areas_of_interest VARCHAR(500), -- comma separated: OUTREACH, CONTENT, EVENT_SUPPORT, MENTORSHIP
    availability VARCHAR(250),
    skills TEXT,
    cv_file_url VARCHAR(500),
    status VARCHAR(30) NOT NULL DEFAULT 'SUBMITTED', -- SUBMITTED, UNDER_REVIEW, ACCEPTED, ONBOARDING, REJECTED
    reviewed_by BIGINT REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE internships (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    requirements TEXT,
    is_paid BOOLEAN NOT NULL DEFAULT FALSE,
    application_deadline DATE,
    status VARCHAR(30) NOT NULL DEFAULT 'OPEN', -- OPEN, CLOSED
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE internship_applications (
    id BIGSERIAL PRIMARY KEY,
    internship_id BIGINT NOT NULL REFERENCES internships(id) ON DELETE CASCADE,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(180) NOT NULL,
    cv_file_url VARCHAR(500),
    status VARCHAR(30) NOT NULL DEFAULT 'SUBMITTED',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =========================================================
-- Donations / Sponsorships
-- =========================================================

CREATE TABLE donation_projects (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    is_general_fund BOOLEAN NOT NULL DEFAULT FALSE,
    active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE donations (
    id BIGSERIAL PRIMARY KEY,
    donor_name VARCHAR(150),
    donor_email VARCHAR(180) NOT NULL,
    amount NUMERIC(12,2) NOT NULL,
    currency VARCHAR(10) NOT NULL DEFAULT 'GMD',
    frequency VARCHAR(20) NOT NULL DEFAULT 'ONE_TIME', -- ONE_TIME, MONTHLY, ANNUAL
    project_id BIGINT REFERENCES donation_projects(id),
    payment_provider VARCHAR(30) NOT NULL DEFAULT 'FLUTTERWAVE',
    provider_tx_ref VARCHAR(150) NOT NULL UNIQUE,
    provider_transaction_id VARCHAR(150),
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING', -- PENDING, SUCCESSFUL, FAILED, CANCELLED
    receipt_sent BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE sponsorships (
    id BIGSERIAL PRIMARY KEY,
    organization_name VARCHAR(200) NOT NULL,
    contact_name VARCHAR(150) NOT NULL,
    contact_email VARCHAR(180) NOT NULL,
    tier VARCHAR(50), -- BRONZE, SILVER, GOLD, PLATINUM
    message TEXT,
    status VARCHAR(30) NOT NULL DEFAULT 'NEW', -- NEW, IN_DISCUSSION, CONFIRMED, DECLINED
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_donations_status ON donations(status);
CREATE INDEX idx_donations_email ON donations(donor_email);

-- =========================================================
-- Partnerships
-- =========================================================

CREATE TABLE partners (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    logo_url VARCHAR(500),
    description VARCHAR(500),
    partnership_model VARCHAR(50), -- FUNDING, TECHNICAL, IN_KIND, RESEARCH, ADVOCACY
    is_current BOOLEAN NOT NULL DEFAULT TRUE,
    display_order INT NOT NULL DEFAULT 0
);

CREATE TABLE partnership_inquiries (
    id BIGSERIAL PRIMARY KEY,
    organization_name VARCHAR(200) NOT NULL,
    contact_name VARCHAR(150) NOT NULL,
    contact_email VARCHAR(180) NOT NULL,
    partnership_model VARCHAR(50),
    message TEXT,
    status VARCHAR(30) NOT NULL DEFAULT 'NEW',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =========================================================
-- Success Stories
-- =========================================================

CREATE TABLE success_stories (
    id BIGSERIAL PRIMARY KEY,
    slug VARCHAR(180) NOT NULL UNIQUE,
    title VARCHAR(250) NOT NULL,
    narrative TEXT NOT NULL,
    photo_url VARCHAR(500),
    video_url VARCHAR(500),
    program_area VARCHAR(150),
    person_type VARCHAR(30), -- BENEFICIARY, VOLUNTEER, PARTNER
    consent_given BOOLEAN NOT NULL DEFAULT FALSE,
    involves_minor BOOLEAN NOT NULL DEFAULT FALSE,
    published BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =========================================================
-- Resource Library
-- =========================================================

CREATE TABLE resources (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(250) NOT NULL,
    description VARCHAR(500),
    category VARCHAR(60), -- HEALTH_GUIDE, RESEARCH_REPORT, TRAINING_MANUAL, POSTER, POLICY_DOCUMENT, ADVOCACY
    language VARCHAR(30) NOT NULL DEFAULT 'en',
    file_url VARCHAR(500) NOT NULL,
    file_format VARCHAR(20), -- PDF, DOCX, PPTX
    gated BOOLEAN NOT NULL DEFAULT FALSE,
    download_count BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE resource_downloads (
    id BIGSERIAL PRIMARY KEY,
    resource_id BIGINT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
    email VARCHAR(180),
    downloaded_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =========================================================
-- Blog
-- =========================================================

CREATE TABLE blog_posts (
    id BIGSERIAL PRIMARY KEY,
    slug VARCHAR(180) NOT NULL UNIQUE,
    title VARCHAR(250) NOT NULL,
    summary VARCHAR(500),
    body TEXT NOT NULL,
    cover_image_url VARCHAR(500),
    author_id BIGINT REFERENCES users(id),
    category VARCHAR(80),
    read_time_minutes INT,
    status VARCHAR(30) NOT NULL DEFAULT 'DRAFT',
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE blog_tags (
    blog_post_id BIGINT NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
    tag VARCHAR(80) NOT NULL,
    PRIMARY KEY (blog_post_id, tag)
);

CREATE TABLE blog_comments (
    id BIGSERIAL PRIMARY KEY,
    blog_post_id BIGINT NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
    commenter_name VARCHAR(150) NOT NULL,
    commenter_email VARCHAR(180),
    comment TEXT NOT NULL,
    approved BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =========================================================
-- Contact
-- =========================================================

CREATE TABLE contact_messages (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(180) NOT NULL,
    subject_category VARCHAR(50), -- GENERAL, PARTNERSHIP, MEDIA, VOLUNTEER, DONOR
    message TEXT NOT NULL,
    handled BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =========================================================
-- Interactive Tools: usage logs (BMI, Water intake, Myth-or-fact plays)
-- =========================================================

CREATE TABLE tool_usage_logs (
    id BIGSERIAL PRIMARY KEY,
    tool_name VARCHAR(60) NOT NULL, -- BMI_CALCULATOR, WATER_CALCULATOR, MENTAL_WELLNESS, MYTH_OR_FACT
    user_id BIGINT REFERENCES users(id),
    result_summary VARCHAR(500),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =========================================================
-- Newsletter
-- =========================================================

CREATE TABLE newsletter_subscribers (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(180) NOT NULL UNIQUE,
    subscribed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    active BOOLEAN NOT NULL DEFAULT TRUE
);

-- Seed roles
INSERT INTO roles (name) VALUES
    ('ROLE_ADMIN'), ('ROLE_EDITOR'), ('ROLE_HEALTH_REVIEWER'), ('ROLE_STAFF'), ('ROLE_YOUTH'), ('ROLE_DONOR');
