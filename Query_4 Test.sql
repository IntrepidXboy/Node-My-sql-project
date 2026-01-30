create database test;
use test;

create table employee(
	emp_id int primary key auto_increment,
    emp_name varchar(50),
    emp_age int ,
    emp_salary decimal(5,2),
    hire_date date,
    check (emp_age >= 23)
);

insert into employee(emp_name,emp_age,emp_salary,hire_date)
values ("Ayush" , 24 , 500.55 , "2040-01-01") , 
("Prakhar" , 35 , 451.20 , "2055-12-12") ,
("Mohit" , 26, 745-58 , "2028-09-14") ,
("Dwidit" , 42 , 123.12 , "2046-10-08" ) ;

select * from employee;
select * from employee 
order by emp_name asc;


create table customer(
	cust_id int primary key auto_increment,
    first_name varchar(50),
    last_name varchar(50)
);

insert into customer(first_name , last_name) 
values ("John" , "Garcia"),
("Alex" , "Goggins"),
("Harry" , "Potter");

select * from customer;

create table transactions(
	transaction_id int primary key auto_increment,
    amount decimal(5,2),
    cust_id int, 
	foreign key(cust_id) references customer(cust_id)   -- this how we use foreign key. 
);

insert into transactions(amount , cust_id)
values (39.20 , null),
	   (85.25 , null);
       
select * from transactions;

select * from transactions
inner join customer
on transactions.cust_id = customer.cust_id; -- this retrieves data by joining two tables: transactions and customer.

select * from transactions
right join customer
on transactions.cust_id = customer.cust_id; -- RIGHT JOIN returns all customers and their transactions, showing NULLs for transaction data when a customer has no transactions.


-- group by (below)

use test;

create table transactions(
	transaction_id int primary key auto_increment,
    amount decimal(5,2),
    customer_id int ,
    order_date date
);

insert into transactions(amount , customer_id , order_date)
values (23.90 , null , "2026-01-10") ;
	   
select * from transactions;
select * from transactions where customer_id is null; -- this is how we view the data having null id in the exisiting table.

select * from transactions;
select * from transactions where customer_id is not null; -- this is how we view data whoose id is not null in the exisiting table.

select sum(amount) , order_date
from transactions 
group by order_date; -- this is how we check on a particular date how much amount of transactions is done.

select min(amount) , order_date
from transactions 
group by order_date; -- this shows the minimum amount of transaction done on that day.

select max(amount) , order_date
from transactions 
group by order_date; -- this shows the maximum amount of transaction done on that day.

select count(amount) , order_date
from transactions 
group by order_date; -- this shows the number of transactions occured.

select count(amount) , customer_id
from transactions 
group by customer_id;

select sum(amount) , customer_id
from transactions 
group by customer_id;

select min(amount) , customer_id
from transactions 
group by customer_id;

select count(amount) , customer_id
from transactions 
group by customer_id
having count(amount) > 1; -- in group by we use having not where.
