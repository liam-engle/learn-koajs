# My First Koa Application
## Description
This is a Web Application that will serve a blog site. This blog site has
 a home page, an about page, and a feed page. The feed page is a listing 
of every post stored in the database. The feed page posts will only show 
a short snippet of the text in the post along with the title. When the 
title is clicked it will load the post from the database. There is also 
a login page which will have an authentication logic that will process 
the password and verify the username exists in the database table USERS. 
This application is in no way secure enough to store secrets or 
Personally Identifiable Information (PII). 
## DO NOT STORE PII ON THIS APPLICATION
## ISSUES
- Needs environment variables (dotenv is defaulting despite module and
file existing.
- Needs login logic
- Needs post-create
- Needs post-submit
- Would like a better solution for css of posts
