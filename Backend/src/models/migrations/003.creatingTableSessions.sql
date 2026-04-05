create table Sessions (
    userId varchar(100) not null,
    refreshToken varchar(100) not null,
    index(userId),
    primary key(userId),
    foreign key (userId) references Users(userId)
)