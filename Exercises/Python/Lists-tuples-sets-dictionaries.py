raw_names = ["  alice ", "BOB", "alice", "Charlie ", "",None, "bob", "dave", "  ", "ALICE"]
team_a = ["alice", "bob", "charlie"]
team_b = ["bob", "dave", "eve"]
marks = {"alice": 82, "bob": 67, "charlie": 91, "dave": 45}

# Clean raw_names: drop None and empty or whitespace-only entries, strip spaces, and lowercase everything.
# Remove duplicates but keep the original order (use a list plus a set for "seen").
# newset = set()
# print(raw_names)
# for i,v in enumerate(raw_names):
#   if v is None or v.strip() == "":
#     raw_names.pop(i)
#   else:
#     newset.add(v.strip().lower())

# print(newset)

# Print the cleaned names sorted alphabetically, and in reverse order.

# print(f"reverses set = {sorted(newset, reverse=True)}")

# Build a dictionary of how many times each name appeared in the cleaned-but-not-deduplicated list, e.g. {"alice": 3, ...}.

# newlist = []
# for i , v in enumerate(raw_names):
#   if v is None or v.strip() == "":
#     raw_names.pop()
#   else:
#     newlist.append(v.strip().lower())
    
# print(newlist)
# newdict = {}
# for i in newlist:
#   if i in newdict:
#     newdict[i] += 1 
#   else:
#     newdict[i] = 1
    
# print(newdict)

# # Print the name that appears most often, without using max() on the dict.
# print(max(newdict.values()))

# Using the team lists and sets: print who is in both teams, who is only in team A, and everyone in either team.
# a = set(team_a)
# b = set(team_b)
# print("In both:", sorted(a & b))         # ['bob']
# print("Only in A:", sorted(a - b))       # ['alice', 'charlie']
# print("In either:", sorted(a | b))       # ['alice', 'bob', 'charlie', 'dave', 'eve']
# Using marks: print each student with a pass or fail (pass is 50 or more), the average mark, and the topper's name

# toppermarks = 0
# toppername = ""
# for key,val in marks.items():
#   if val > 50:
#     print(f"{key} passed with {val} marks")
#     if(toppermarks< val):
#       toppermarks = val
#       toppername = key
#   else:
#     print(f"{key} Failed with {val} marks")
# print(f"{toppername} topped the test with {toppermarks}")

# Create a new dictionary of only students with marks above 60.
# passedstud = {}
# for key,val in marks.items():
#   if val > 60:
#    passedstud[key]  = val
#   else:
#     print(f"Couldn't add {key} cause of {val} marks")
# print(passedstud)


# Swap each (name, mark) pair using tuple unpacking, and print a list of (mark, name) tuples sorted by mark, highest first.
# tuplelist = []

# for key, val in marks.items():
#   tuplelist.append((key,val))
  
# print(sorted(tuplelist , key=lambda  x:x[1] , reverse=True))


# Bonus: group the students by grade (A is 90+, B is 75+, C is 50+, F is below 50) into a dictionary of lists, like {"A": ["charlie"], ...}.

# grade = {"A":[],"B":[], "C" : [], "F" : []}

# for key, val in marks.items():
#   if val >= 90:
#     grade["A"] += [key] 
#   elif val >= 75:
#     grade["B"] += [key]
#   elif val >= 50 :
#     grade["C"] += [key]
#   else :
#     grade["F"] += [key]
# print(grade)

