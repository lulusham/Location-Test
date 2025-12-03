CREATE TABLE users (
  id varchar(64),
  email varchar(255),
  phone varchar(20),
  password_hash varchar(255)
);

INSERT INTO users VALUES
('u1','john.peterson@example.com','555-219-4433','$2b$10$HASHHERE...');
