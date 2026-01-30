create database college ; 

use college;

create table students(
	student_id int primary key auto_increment,
    student_name varchar(50),
    student_subject varchar(50)
);

alter table students rename to student;  -- this syntax changes the table name. Like here 'students' is replaced by 'student'.
alter table student modify student_id int not null auto_increment; -- what this does is it modifies the data inside the table. 
alter table student add student_phone varchar(15); -- this add the columns in the existing table. 
alter table student rename column student_phone to student_email; -- renames the column of the existing table. 
alter table student modify student_email varchar(100); -- modifies the character that can be stored inside the column of existing table.
alter table student add student_age int; -- this add the columns in the existing table. 
alter table student add enroll_date date;
alter table student add fees decimal(6 , 2) ; 

alter table student add student_address int;
alter table student drop student_address; -- this deletes the columns in the existing table


insert into student(student_name , student_subject , student_email , student_age) 
values("Lavin","Maths","lavin@gmail.com","16"),("Elon","Eng","elon@gmail.com","54"),("Mark","Science","mzuck@gmail.com","41");

insert into student(student_name , student_subject , student_email , student_age , enroll_date , fees)
values("David" , "SST" , "alpharunner@gmail.com" ,23 , "2026-01-17" , 34.23);

select * from student;
select * from student where student_age >= 20; -- we can also give conditions.
select * from student where student_age <> 20; -- <> = != are same which means not equal to.

-- set sql_safe_updates = 0;  -- this disable the safe-mode only for this session i.e this query.

update student set student_age = 20 where student_id = 3 ; -- this updates the data of the column in the existing table.
update student set student_id = 4 where student_id = 5;

delete from student where student_id = 4; -- this deletes the row when the conditions are meet in where.

drop table student;

desc student;