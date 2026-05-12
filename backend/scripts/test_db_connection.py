"""
Test MySQL connection using backend/.env (same as Flask).
Run from backend folder:
  .\\.venv\\Scripts\\python.exe scripts\\test_db_connection.py
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(os.path.dirname(__file__)), ".env"))

try:
    import mysql.connector
except ImportError:
    print("Install deps first: pip install -r requirements.txt")
    sys.exit(1)


def main():
    host = os.getenv("DB_HOST", "localhost")
    port = int(os.getenv("DB_PORT", "3306"))
    user = os.getenv("DB_USER", "root")
    password = os.getenv("DB_PASSWORD", "")
    database = os.getenv("DB_NAME", "college_event_db")

    print(f"Connecting: user={user!r} host={host!r} port={port} database={database!r}")

    try:
        conn = mysql.connector.connect(
            host=host,
            port=port,
            user=user,
            password=password,
            database=database,
        )
    except mysql.connector.Error as e:
        print(f"FAILED: {e}")
        print("\nChecks:")
        print("  1) MySQL Server is running (Services app -> MySQL)")
        print("  2) DB_NAME exists: CREATE DATABASE college_event_db;")
        print("  3) DB_USER and DB_PASSWORD in backend\\.env match MySQL root (or your user)")
        print("  4) Run database\\schema.sql in Workbench on that database")
        return 1

    cur = conn.cursor()
    cur.execute("SHOW TABLES")
    tables = [r[0] for r in cur.fetchall()]
    print(f"OK — connected. Tables: {', '.join(tables) if tables else '(none — run schema.sql)'}")
    cur.close()
    conn.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
