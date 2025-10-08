
# SQLite Notes

DB Browser for SQLite

> New Database (save with .db extension)
> New Table
> ...


data types:
 - integer
 - text
 - real
 - null
 - blob
 
 
 CREATE TABLE IF NOT EXISTS projects (
	id integer PRIMARY KEY,
	name text NOT NULL,
	begin_date text,
	end_date text
);