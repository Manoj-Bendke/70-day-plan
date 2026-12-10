import json
from pathlib import Path
import csv

# base_dir = Path(__file__).resolve().parent
# jsonfile = base_dir / "config.json"

# with open(jsonfile, "r", encoding="utf-8") as f:
#     data = json.load(f)

# print(data)

# base_dir = Path(__file__).resolve().parent
# csvfile = base_dir/"student.csv"
# print(csvfile.exists())

# try :
#   with open(csvfile , newline="",encoding="utf-8")as f:
#     data = csv.DictReader(f)
#     rows = list(data)
#     rows = [{**v, 'marks': int(v['marks'])} for v in rows]

#     print(rows)
# except (OSError, csv.Error, UnicodeDecodeError) as e :
#        print(f"Unexpected {type(e).__name__}: {e}")

# base_dir = Path(__file__).resolve().parent
# csvfile = base_dir / "student.csv"
# jsonfile = base_dir / "config.json"

# print(csvfile.exists())
# try:
#     with open(jsonfile, "r", encoding="utf-8")as j:
#         data = json.load(j)
#         pass_marks = data['pass_mark']
#         with open(csvfile, newline="", encoding="utf-8") as f:
#             data = csv.DictReader(f)
#             rows = list(data)
#             upper = [i["name"].upper() for i in rows]
#             passed = [i for i in rows if int(i["marks"]) > pass_marks]
#             namedict = {i['name']:i['marks'] for i in rows} 
#             cityset = {i['city'] for i in rows}
#             print(upper)
#             print(passed)
#             print(namedict)
#             print(cityset)
# except (OSError, csv.Error, UnicodeDecodeError) as e:
#     print(f"Unexpected {type(e).__name__}: {e}")


base_dir = Path(__file__).resolve().parent
reportfile = base_dir/ "report.json"
file = reportfile.touch()

print(reportfile.exists())