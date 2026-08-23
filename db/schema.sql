-- Run this once against your database (see README for setup instructions).

create table if not exists friends (
  id serial primary key,
  name text not null unique
);

create table if not exists predictions (
  friend_id integer not null references friends(id) on delete cascade,
  team text not null,
  predicted_position integer not null check (predicted_position between 1 and 20),
  primary key (friend_id, team)
);
