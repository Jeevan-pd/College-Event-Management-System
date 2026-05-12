import os
import sys

from dotenv import load_dotenv
import mysql.connector
from werkzeug.security import generate_password_hash


def main():
    if len(sys.argv) < 4:
        print("Usage: py scripts/create_admin.py <name> <email> <password>")
        return 2

    name, email, password = sys.argv[1], sys.argv[2], sys.argv[3]
    load_dotenv()

    conn = mysql.connector.connect(
        host=os.getenv("DB_HOST", "localhost"),
        port=int(os.getenv("DB_PORT", "3306")),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD", ""),
        database=os.getenv("DB_NAME", "college_event_db"),
    )
    try:
        cur = conn.cursor()
        cur.execute("SELECT admin_id FROM admins WHERE email=%s", (email.lower(),))
        if cur.fetchone():
            print("Admin already exists for this email.")
            return 1

        cur.execute(
            "INSERT INTO admins (name, email, password_hash) VALUES (%s, %s, %s)",
            (name.strip(), email.strip().lower(), generate_password_hash(password)),
        )
        conn.commit()
        print("Admin created successfully.")
        return 0
    finally:
        conn.close()


if __name__ == "__main__":
    raise SystemExit(main())

