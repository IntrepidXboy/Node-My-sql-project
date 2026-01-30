CREATE DATABASE school ;  -- Creates the database .Can create either in both small letter or capital letter.

USE school; -- This selects the database . 

-- One more thing now if you just run this much then there will be an problem and the problem will be that this will not create because
-- it is not highlighted . In order to that just highlight by moving cursor. 

CREATE TABLE student(  -- it creates the table in the selected database.
student_id int primary key auto_increment,
first_name varchar(50),
last_name varchar(50),
subject varchar(50) not null default "Maths" -- over here not null means it cannot be empty and default sets predefined value.
);

insert into student(first_name , last_name) values("Lavin" , "Khandelwal"); -- it inserts the value in the table of the database

insert into student(first_name , last_name , subject) values("Elon" , "Musk" , "Science" );

insert into student(first_name , last_name , subject) values("Alex" , "Doe" , "English" );

insert into student(first_name , last_name , subject) values("Jeff" , "Bezoz" , "Hindi" );


select * from student;  -- Shows all the records (rows) in the table. "*" over here means all.
select first_name from student; -- Shows all record related to first_name.
select first_name,last_name from student;
select * from student where student_id = 1; -- it is another way of finding the data. Here anything can be used otherthan id too.
select first_name from student where student_id = 2;

drop table student; -- Is used to permanently delete a table from the database. Now when desc done it will not be shown.
drop database school; -- Is used to permanently delete the database.

desc student; -- Shows the structure of the table, not the data.






