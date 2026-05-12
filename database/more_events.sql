-- Extra sample events only (run after schema + admin exists with admin_id = 1).
-- Skip this file if you already ran the latest database/seed.sql (those rows are included there).
-- USE college_event_db;

INSERT INTO events (title, description, category, venue, event_date, start_time, end_time, capacity, created_by_admin_id)
VALUES
  ('Career Fair 2026', 'Meet recruiters and explore internships and placements.', 'Career', 'Main Quadrangle', '2026-06-12', '09:00:00', '14:00:00', 300, 1),
  ('Sports Day', 'Track and field events for all departments.', 'Sports', 'College Ground', '2026-06-18', '08:00:00', '17:00:00', 500, 1),
  ('Debate: Future of Tech', 'Inter-department debate competition.', 'Debate', 'Conference Room', '2026-06-20', '15:00:00', '17:30:00', 80, 1),
  ('Workshop: React Basics', 'Hands-on frontend workshop with mini project.', 'Workshop', 'Computer Lab 1', '2026-06-22', '11:00:00', '13:30:00', 40, 1),
  ('Hackathon Sprint', 'Team hackathon with judging and demos.', 'Hackathon', 'Innovation Hub', '2026-06-28', '09:00:00', '21:00:00', 100, 1),
  ('Blood Donation Camp', 'NSS-organised donation drive.', 'Social', 'Medical Block', '2026-07-02', '09:30:00', '16:00:00', 150, 1);
