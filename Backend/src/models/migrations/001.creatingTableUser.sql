create table Users (
    userId varchar(100) not null,
    email varchar(100) not null,
    username varchar(100) not null,
    password varchar(100) not null,
    created datetime not null default current_timestamp,
    index(email),
    primary key(userId, email)
)