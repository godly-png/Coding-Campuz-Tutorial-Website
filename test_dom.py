import requests
from bs4 import BeautifulSoup
import json

url = "https://www.w3schools.com/html/default.asp"
headers = {
    'User-Agent': 'Mozilla/5.0'
}
response = requests.get(url, headers=headers)
soup = BeautifulSoup(response.content, 'html.parser')

sidebar = soup.find(id='sidenav')
if not sidebar:
    sidebar = soup.find(id='leftmenuinnerinner')

print("Sidebar found!")
def print_dom(element, level=0):
    if level > 4: return
    for child in element.children:
        if child.name:
            classes = ".".join(child.get('class', []))
            print("  " * level + f"<{child.name} class='{classes}'>")
            if child.name in ['h2', 'a', 'div', 'button']:
                if child.name == 'a' or child.name == 'h2':
                    print("  " * level + f"  Text: {child.text.strip()}")
            print_dom(child, level + 1)
            
print_dom(sidebar)

