"""Conexión SQLite e inicialización de tablas (sqlite3 estándar, sin ORM)."""
import os
import sqlite3

DEFAULT_DB_PATH = "todos.db"


def get_db_path() -> str:
    return os.environ.get("TODOS_DB_PATH", DEFAULT_DB_PATH)


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(get_db_path())
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with get_connection() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS todos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                description TEXT,
                status TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending', 'done'))
            )
            """
        )
    conn.close()
