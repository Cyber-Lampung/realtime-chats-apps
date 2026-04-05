create table IdentificationUser (
    numberId varchar(100) not null,
    userId varchar(100) not null,
    identificationNumber varchar(50) not null,
    created datetime not null default current_timestamp,
    index(identificationNumber),
    primary key(identificationNumber),
    foreign key(userId) references Users(userId)
)