import os
import mysql.connector


def get_connection():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST", "localhost"),
        port=int(os.getenv("DB_PORT", "3306")),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD", ""),
        database=os.getenv("DB_NAME", "college_event_db"),
    )


def fetch_one(cursor):
    row = cursor.fetchone()
    if row is None:
        return None
    columns = cursor.column_names
    return dict(zip(columns, row))


def fetch_all(cursor):
    rows = cursor.fetchall()
    columns = cursor.column_names
    return [dict(zip(columns, r)) for r in rows]

