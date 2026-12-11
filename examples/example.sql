-- Line comment: https://example.com
/*
 * Block comment: https://example.com/docs
 */
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  status VARCHAR(16) DEFAULT 'active'
);

CREATE TABLE posts (
  id INTEGER PRIMARY KEY,
  user_id INTEGER REFERENCES users (id),
  title TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (id, name, status)
VALUES (1, 'Kai', 'active'), (2, 'Legacy', NULL);

SELECT u.name, UPPER(u.status) AS status, COUNT(p.id) AS post_count
FROM public.users AS u
LEFT JOIN posts AS p ON p.user_id = u.id
WHERE u.status IS NOT NULL AND u.id <= 255
GROUP BY u.name, u.status
HAVING COUNT(p.id) > 0
ORDER BY post_count DESC
LIMIT 10;

UPDATE users SET status = 'inactive' WHERE name LIKE 'Leg%';
DELETE FROM users WHERE status IS NULL;
