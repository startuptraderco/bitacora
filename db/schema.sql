CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS daily_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  trade_date date NOT NULL,
  pnl numeric(14, 2) NOT NULL,
  trades integer NOT NULL DEFAULT 0 CHECK (trades >= 0),
  wins integer NOT NULL DEFAULT 0 CHECK (wins >= 0),
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT daily_results_user_date_unique UNIQUE (user_id, trade_date),
  CONSTRAINT daily_results_wins_lte_trades CHECK (wins <= trades)
);
