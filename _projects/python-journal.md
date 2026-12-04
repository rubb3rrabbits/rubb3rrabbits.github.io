---
title: "Python Journal"
summary: "A lightweight, password-protected local CLI journal app built with Python, SQLite, and bcrypt."
status: building
stage: "Prototype"
started: 2026-10-09
updated: 2026-12-04
live_url: ""
repo_url: "https://github.com/rubb3rrabbits/python-journal"
---

## The Idea

A clean, lightweight, local-first journaling app written in Python. The goal is a simple daily writing tool that stores everything locally, keeps entries organized with tags, and protects private notes behind password authentication and encryption—without relying on cloud services.

## Where It's At Right Now

The core foundation is working end-to-end as a terminal app split across three modules:

- **Authentication (`auth.py`)** — Salted password hashing and verification using `bcrypt`.
- **Database Layer (`database.py`)** — Local SQLite database (`journal.db`) with `users` and `entries` tables, unique usernames, automatic `created_at` timestamps, `ON DELETE CASCADE` foreign keys, and parameterized SQL queries.
- **CLI Interface (`main.py`)** — Interactive menu loop supporting account registration, login/logout, writing new entries (with non-empty validation), and viewing all entries sorted newest-first.

Right now it handles creating and reading entries, while editing, deleting, tagging, and encrypting entry contents at rest are still on the roadmap.

## What I'm Learning

- Hashing and verifying passwords safely with `bcrypt` (handling salts and UTF-8 byte encoding).
- Designing a relational SQLite schema in Python (`sqlite3`), writing parameterized queries to prevent SQL injection, and handling integrity constraints like `UNIQUE` and foreign keys.
- Separating responsibilities cleanly across Python modules (`auth.py`, `database.py`, `main.py`).
- Thinking through the difference between login authentication and true encryption at rest for local data.

## Next Steps

- [ ] **Quick fixes & setup** — Switch password prompts to `getpass.getpass()`, add registration confirmation and empty-input checks, move `PRAGMA foreign_keys = ON` into `get_connection()`, add `requirements.txt`, and fix minor `.gitignore` / README cleanup.
- [ ] **Edit, delete & multi-line entries** — Add `update_entry` and `delete_entry` in `database.py`, display selectable entry IDs, and support multi-line entry writing in the CLI.
- [ ] **Tag system** — Add `tags` and `entry_tags` join tables, CLI prompts to attach/remove tags, and filtering by tag.
- [ ] **Encryption at rest** — Encrypt entry titles and contents before storing them in `journal.db` (e.g., via `cryptography.fernet` with a password-derived key or SQLCipher).
- [ ] **Search, tests & polish** — Add keyword/date search, replace manual `__main__` test blocks with a `pytest`/`unittest` suite, support Markdown/JSON export, and optionally polish the interface with `rich` or `textual`.
