create table Kontak (
    userId varchar(100) not null,
    username varchar(100) not null,
    identityNumber varchar(30) not null,
    created datetime default current_timestamp,
    index(userId)
)