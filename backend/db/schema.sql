-- backend/db/schema.sql — MySQL 8.0 / MariaDB 10.6+ schema for شاهنامه‌باز
-- Idempotent: every statement uses IF NOT EXISTS, so it is safe to run on boot.
-- Charset utf8mb4 everywhere so Persian text and emoji both fit.

CREATE TABLE IF NOT EXISTS players (
  id              VARCHAR(64)  NOT NULL,
  nickname        VARCHAR(64)  NOT NULL,
  phone           VARCHAR(16)  NULL,               -- canonical account key: the same phone on any device is ONE player
  elo             INT          NOT NULL DEFAULT 1000,
  wins            INT          NOT NULL DEFAULT 0,
  losses          INT          NOT NULL DEFAULT 0,
  draws           INT          NOT NULL DEFAULT 0,
  matches         INT          NOT NULL DEFAULT 0,
  total_points    INT          NOT NULL DEFAULT 0,
  correct_answers INT          NOT NULL DEFAULT 0,
  total_answers   INT          NOT NULL DEFAULT 0,
  last_seen       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  created_at      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_players_leaderboard (elo DESC, wins DESC, total_points DESC),
  KEY idx_players_matches (matches),
  KEY idx_players_phone (phone)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS questions (
  id             VARCHAR(64)  NOT NULL,
  question       VARCHAR(400) NOT NULL,
  options        TEXT         NOT NULL,           -- JSON array of 4 strings
  correct_answer TINYINT      NOT NULL,           -- 0..3
  explanation    VARCHAR(600) NOT NULL DEFAULT '',
  category       VARCHAR(64)  NOT NULL DEFAULT 'عمومی',
  difficulty     ENUM('easy','medium','hard') NOT NULL DEFAULT 'easy',
  source_url     VARCHAR(512) NULL,                   -- source page (Ganjoor/Wikipedia) used to verify the answer
  active         TINYINT      NOT NULL DEFAULT 1,
  created_at     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_questions_active (active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS matches (
  id             VARCHAR(64) NOT NULL,
  mode           VARCHAR(16) NOT NULL DEFAULT 'duel',
  status         VARCHAR(16) NOT NULL DEFAULT 'active',   -- active | finished | aborted
  question_ids   TEXT        NOT NULL,                    -- JSON array
  question_count INT         NOT NULL,
  winner_id      VARCHAR(64) NULL,
  duration_ms    INT         NULL,
  created_at     DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  finished_at    DATETIME    NULL,
  PRIMARY KEY (id),
  KEY idx_matches_created (created_at),
  KEY idx_matches_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS match_participants (
  match_id       VARCHAR(64) NOT NULL,
  player_id      VARCHAR(64) NOT NULL,
  nickname       VARCHAR(64) NOT NULL,
  score          INT         NOT NULL DEFAULT 0,
  correct        INT         NOT NULL DEFAULT 0,
  wrong          INT         NOT NULL DEFAULT 0,
  unanswered     INT         NOT NULL DEFAULT 0,
  total_answer_ms INT        NOT NULL DEFAULT 0,
  result         VARCHAR(16) NOT NULL DEFAULT 'pending',  -- win | loss | draw | abandoned
  PRIMARY KEY (match_id, player_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS answers (
  id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  match_id     VARCHAR(64) NOT NULL,
  player_id    VARCHAR(64) NOT NULL,
  question_id  VARCHAR(64) NOT NULL,
  option_index TINYINT     NOT NULL,
  correct      TINYINT     NOT NULL,
  points       INT         NOT NULL,
  time_ms      INT         NOT NULL,
  created_at   DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_answer (match_id, player_id, question_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS family_rooms (
  id             VARCHAR(64) NOT NULL,
  code           VARCHAR(8)  NOT NULL,
  host_player_id VARCHAR(64) NOT NULL,
  status         VARCHAR(16) NOT NULL DEFAULT 'lobby',    -- lobby | active | finished | closed
  question_ids   TEXT        NULL,
  question_count INT         NOT NULL DEFAULT 0,
  created_at     DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  finished_at    DATETIME    NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_room_code (code),
  KEY idx_rooms_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS room_participants (
  room_id    VARCHAR(64) NOT NULL,
  player_id  VARCHAR(64) NOT NULL,
  nickname   VARCHAR(64) NOT NULL,
  score      INT         NOT NULL DEFAULT 0,
  correct    INT         NOT NULL DEFAULT 0,
  wrong      INT         NOT NULL DEFAULT 0,
  unanswered INT         NOT NULL DEFAULT 0,
  connected  TINYINT     NOT NULL DEFAULT 1,
  is_host    TINYINT     NOT NULL DEFAULT 0,
  joined_at  DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (room_id, player_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS room_results (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  room_id       VARCHAR(64) NOT NULL,
  room_code     VARCHAR(8)  NOT NULL,
  player_id     VARCHAR(64) NOT NULL,
  nickname      VARCHAR(64) NOT NULL,
  score         INT         NOT NULL,
  correct       INT         NOT NULL,
  rank_position INT         NOT NULL,   -- final rank inside this family game
  created_at    DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_room_results_room (room_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS leads (
  id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  phone           VARCHAR(20) NOT NULL,
  consent         TINYINT     NOT NULL DEFAULT 0,
  player_nickname VARCHAR(64) NOT NULL DEFAULT '',
  source          VARCHAR(32) NOT NULL DEFAULT 'result-screen',
  created_at      DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_lead_phone (phone)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
