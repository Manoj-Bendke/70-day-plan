# def iseven(n):
#   if n % 2 == 0 :
#     return True
#   else:
#     return False

# print(iseven(5))


# def factorial(n):
#   result = 1
#   if n <= 0 :
#     raise ValueError ("Number cant be zero or negative")
#   else:
#     for i in range(1,n+1):
#       result = result * i
#   return result

# print(factorial(3))

# import math


# def isprime(n):
#     if n <= 1:
#         return False
#     for i in range(2, math.isqrt(n) + 1):
#         if n % i == 0:
#             return False
#     return True

# print(isprime(15))


raw_names = [
    "  alice ",
    "BOB",
    "alice",
    "Charlie ",
    "",
    None,
    "bob",
    "dave",
    "  ",
    "ALICE",
]


cleaned = []


def clean(arg):
    for i, v in enumerate(arg):
        if v is None or v.strip() == "":
            raw_names.pop(i)
        else:
            cleaned.append(v.strip().lower())
    return cleaned


clean(raw_names)


# seen = set()
# unique = []


# def unique_in_order(items):
#   for name in items:
#     if name not in seen:
#       seen.add(name)
#       unique.append(name)
#   return unique

# print(unique_in_order(cleaned))

# count = {}


# def count_items(items):
#   for i in items:
#     if i in count:
#       count[i] += 1
#     else:
#       count[i] = 1
#   return count

# print(count_items(cleaned))

# def get_grade(marks):
#   if marks > 100 or marks < 0 :
#     raise ValueError("Marks cannot be more than 100 or less than 0")
#   elif marks >= 90 :
#     return "A+"
#   elif marks >= 75 :
#       return "B+"
#   elif marks >= 50 :
#      return "c+"
#   else :
#     return "F"
  
# print(get_grade(90))

# def stats (*num):
#   return  f"max = {max(num)}, min = {min(num)}, avg = {sum(num)//len(num)}"

# print(stats(34,55,6,7,88,9))


# dict = {}
# def build_profile(name, **details) :
#  return f"{name}  : {details}" 

# print(build_profile("manoj" , city =  "dapka", age  =  23, gender  =  "male" ))

# def add(i):
#   return i+1

# def apply_to_all(func, *items):
#   data = []
#   for i in items :
#    data.append(func(i))
#   return data
 
# print(apply_to_all(add ,3,54,45,6,5))

# def apply_to_all(func,*items):
#   data = []
#   for i in items :
#     data.append(func(i))
#   return data

# print(apply_to_all(str.lower,"A","B"))

# print(apply_to_all(lambda x : x +1 , 34,56,7,8,9,6,0))
# out = 0 
# def compose (func1,func2, inp):
#    out = func2(inp)
#    out = func1(out)
#    return out
 
# def add2(i):
#   print("added")
#   return i+2
# def sub1(i):
#   print("subed")
#   return i - 1 

# print(compose(add2,sub1,3))