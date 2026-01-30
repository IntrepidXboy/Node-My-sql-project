create database company_db ;

use company_db;

create table employees(
	emp_id int primary key not null auto_increment,
    emp_name varchar(50),
    salary decimal(10 , 2),
    join_date date
);

insert into employees(emp_name,salary,join_date) values("Ayush" , 420.32 , "2026-01-17" );
insert into employees(emp_name,salary,join_date) values("Prakhar" ,300.01 , "2020-03-08" );
insert into employees(emp_name,salary,join_date) values("Mohit" , 900.98 , "2023-04-14" );
insert into employees(emp_name,salary,join_date) values("Dwidit" , 255.60 , "2022-07-01" );
insert into employees(emp_name,salary,join_date) values("Manan" , 163.96 , "2026-12-30" );

select * from employees;
drop table employees;

delete from employees where emp_id = 1;