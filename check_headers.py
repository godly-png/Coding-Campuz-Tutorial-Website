import requests

response = requests.get("https://www.w3schools.com/html/default.asp")
print(response.headers)
