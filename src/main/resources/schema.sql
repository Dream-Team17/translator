CREATE TABLE IF NOT EXISTS translator_account (
    username VARCHAR(100) PRIMARY KEY,
    password_hash VARCHAR(255) NOT NULL
);
