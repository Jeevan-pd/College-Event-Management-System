-- Seed data (use AFTER schema.sql)
-- Demo credentials for testing:
-- Admin:   admin@college.com / Admin123
-- Student: asha@student.com  / Student123

INSERT INTO admins (name, email, password_hash)
VALUES
  ('Admin', 'admin@college.com', 'scrypt:32768:8:1$Y8nrVTtFmODRz0bI$7d32c550e162db8a33d75d974bb002b06f53c6cdb3e34ebaacc91f1eb0229fa9ac66a98fef16a59442155fab63517128658cf5b1b855fc06f378ffdc65f4d384');

INSERT INTO students (name, email, department, year_of_study, phone, password_hash)
VALUES
  ('Asha Kumar', 'asha@student.com', 'CSE', 2, '9876543210', 'scrypt:32768:8:1$WAl4TKItB1bNd696$7b305e2c67401bb345c28ad4160df30488fe91e2a5fc13d6ebeac163049358ac9a9af9d296a4a711de60f642f9f339e1663bab04cc24ce1fa498e58223da7b6e'),
  ('Ravi Singh', 'ravi@student.com', 'ECE', 3, '9123456780', 'scrypt:32768:8:1$WAl4TKItB1bNd696$7b305e2c67401bb345c28ad4160df30488fe91e2a5fc13d6ebeac163049358ac9a9af9d296a4a711de60f642f9f339e1663bab04cc24ce1fa498e58223da7b6e');

INSERT INTO events (title, description, category, venue, event_date, start_time, end_time, capacity, created_by_admin_id)
VALUES
  ('Tech Talk: AI Basics', 'Beginner friendly talk on AI and ML fundamentals.', 'Talk', 'Seminar Hall', '2026-06-01', '10:00:00', '12:00:00', 120, 1),
  ('Coding Contest', '1.5 hour coding contest for all departments.', 'Contest', 'Lab 2', '2026-06-05', '14:00:00', '15:30:00', 60, 1),
  ('Cultural Fest Practice', 'Dance + music practice session.', 'Cultural', 'Auditorium', '2026-06-10', '16:00:00', '18:00:00', 200, 1),
  ('Career Fair 2026', 'Meet recruiters and explore internships and placements.', 'Career', 'Main Quadrangle', '2026-06-12', '09:00:00', '14:00:00', 300, 1),
  ('Sports Day', 'Track and field events for all departments.', 'Sports', 'College Ground', '2026-06-18', '08:00:00', '17:00:00', 500, 1),
  ('Debate: Future of Tech', 'Inter-department debate competition.', 'Debate', 'Conference Room', '2026-06-20', '15:00:00', '17:30:00', 80, 1),
  ('Workshop: React Basics', 'Hands-on frontend workshop with mini project.', 'Workshop', 'Computer Lab 1', '2026-06-22', '11:00:00', '13:30:00', 40, 1),
  ('Hackathon Sprint', 'Team hackathon with judging and demos.', 'Hackathon', 'Innovation Hub', '2026-06-28', '09:00:00', '21:00:00', 100, 1),
  ('Blood Donation Camp', 'NSS-organised donation drive.', 'Social', 'Medical Block', '2026-07-02', '09:30:00', '16:00:00', 150, 1);
