CREATE TABLE Buying (
  name VARCHAR(40),
  email VARCHAR(40) UNIQUE NOT NULL,
  phone INT,
  location VARCHAR(30),
  type VARCHAR(50),
  message TEXT
);

CREATE TABLE Selling (
  name VARCHAR(40),
  email VARCHAR(40) UNIQUE NOT NULL,
  phone INT,
  address VARCHAR(30),
  type VARCHAR(50),
  message TEXT
);



CREATE TABLE valuationRequest (
  name VARCHAR(40),
  email VARCHAR(40) UNIQUE NOT NULL,
  address TEXT,
  type VARCHAR(50),
  message TEXT
);
