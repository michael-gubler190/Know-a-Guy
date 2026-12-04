CREATE TYPE rate_type  AS ENUM ('hourly', 'project');
CREATE TYPE urgency    AS ENUM ('asap', 'soon', 'none');
CREATE TYPE job_status AS ENUM (
    'requested',
    'accepted',
    'rejected',
    'in_progress',
    'canceled',
    'completed'
);

CREATE TABLE job (
    job_id               uuid         PRIMARY KEY DEFAULT uuidv7(),
    client_id            uuid         NOT NULL REFERENCES "user" (user_id),
    professional_id      uuid         NOT NULL REFERENCES "user" (user_id),
    trade                varchar      NOT NULL,
    street_address       varchar      NOT NULL,
    zip                  char(5)      NOT NULL,
    rate                 rate_type    NOT NULL,
    agreed_amount        bigint,
    client_budget        bigint       NOT NULL,
    description          varchar      NOT NULL,
    urgency              urgency      NOT NULL,
    status               job_status   NOT NULL,
    professional_comment text,
    created_at           timestamptz  NOT NULL DEFAULT now(),
    updated_at           timestamptz  NOT NULL DEFAULT now(),

    CONSTRAINT job_zip_format       CHECK (zip ~ '^[0-9]{5}$'),
    CONSTRAINT job_amounts_positive CHECK (
        client_budget >= 0 AND (agreed_amount IS NULL OR agreed_amount >= 0)
    ),
    CONSTRAINT job_parties_differ   CHECK (client_id <> professional_id)
);

ALTER TABLE job ADD CONSTRAINT job_agreed_amount_required CHECK (
    status IN ('requested', 'rejected', 'canceled') OR agreed_amount IS NOT NULL
);

CREATE INDEX job_client_id_idx       ON job (client_id);
CREATE INDEX job_professional_id_idx ON job (professional_id);