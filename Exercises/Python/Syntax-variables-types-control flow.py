# # Print your name, age and city using an f-string.
# name  = "Manoj"
# age = 23
# city = "New York"
# print(f"my name is {name}, i'm {age} years old and i live in {city}")

# Take two numbers from the user and print the sum, difference, product, /, //, % and **.

# num1 = int(input("Enter 1st Number: "))
# num2 = int(input("Enter 2nd Number: "))

# print(f"sum = {num1+num2}, deiffrence = {num1-num2}, product = {num1*num2}, division = {num1/num2}, floor division = {num1//num2}, mod = {num1 % num2}, power = {num1 ** num2} ")

# Take a string and print it uppercased, its length, its first and last characters, and reversed (use slicing [::-1]).

# name = input("Enter ur name: ")
# print(f"uppercased = {name.upper()}, lenght = {len(name)}, first letter ={name[0]}, lastletter = {name[-1]}, reverses = {name[::-1]} ")

# Convert a temperature from Celsius to Fahrenheit, and Fahrenheit to Celsius.

# choice = input("Enter f for fahrenhite and c for celcius")
# temp = int(input("Enter temprature : "))
# if choice == "f":
#   print(f"Temprature in celcius :{(temp - 32) * 5/9} ")
# elif choice == "c" :
#   print(f"Tempratur in fahrenhite : {(temp * 9/5) + 32}")
# else : 
#   print("Invalid input")

# Take a full name like "manoj madhav" and print it in title case with the initials, e.g. Manoj Madhav (M.M.)

# name = input("Enter your full name")
# words = name.split()
# temp = []
# for i in words:
#   temp.append(i[0])

# for j in temp:
#   print(j, end=".")

# 6. Check whether a number is positive, negative or zero.

# num = int(input("Enter a number : "))
# if num == 0:
#   print("number is a zero")
# elif num > 0:
#   print("Numbers a positive")
# elif num < 0:
#   print("Numbers a negative")
# else:
#   print("Invalid input")


# 7. Check whether a year is a leap year (divisible by 4, but not by 100 unless also by 400).

# year = int(input("Enter a year"))
# if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:
#     print("Its a leap year")
# else:
#    print("It's not a leap year")


# Take marks (0 to 100) and print the grade: 90+ A, 75+ B, 50+ C, else F. Reject values outside 0 to 100.

# marks = int(input("Enter marks : "))
# if marks < 0 or marks > 100:
#  print("Invalid input")
# elif marks >= 90:
#   print("A")
# elif marks >= 75:
#   print("B")
# elif marks >= 50:
#   print("c")
# elif marks < 50:
#   print("F")

# Take three numbers and print the largest without using max().

# num1 = int(input("Enter 1st number : "))
# num2 = int(input("Enter 2nd number : "))
# num3 = int(input("Enter 3rd number : "))

# largest = num1
# if num2 > largest:
#     largest = num2
# if num3 > largest:
#     largest = num3
# print(f"{largest} is the largest number")

# 10. Print the multiplication table of a number up to 10.
# num = int(input("Enter number : "))
# for i in range(1,11):
#   print(f"{num} * {i} = {num * i}")

# 11. Sum all numbers from 1 to N with a loop, then check the answer with the formula n*(n+1)//2.

# num = int(input("Enter number : "))
# sum = 0
# for i in range(num+1):
#   sum=sum +i
# print(sum)
# print(num*(num+1)//2)

# 12. Print all even numbers between 1 and 50, but stop when the number goes above 40.

# for i in range(1,51) : 
#   if i > 40 :
#     break
#   elif i%2==0:
#     print(i)


# 13. Count the vowels in a string.

# text = input("Enter a word: ")

# count = 0
# for i in text:
#   if i == "a" or i=="e" or i == "i" or i == "o" or i == "u" :
#     count= count+1

# print(count)

# 14. FizzBuzz for 1 to 30 (multiples of 3: Fizz, of 5: Buzz, of both: FizzBuzz).

# for i in range(1,31):
#   if i%3 == 0 and i%5 == 0:
#     print("FizzBuzz")
#   elif i%3 == 0:
#     print("Fizz")
#   elif i%5 == 0:
#     print("Buzz") 
#   else :
#     print(i)


# 15. Check whether a number is prime. Then use for ... else to rewrite it.

# import math

# n = int(input("Enter number : "))
# if n <= 1:
#   print("Number is not a prime")
# for i in range(2, math.isqrt(n) + 1):
#   if n % i == 0:
#     print ("Number is not a prime")
      # break
#   else:
#     print(f"{n} is prime")