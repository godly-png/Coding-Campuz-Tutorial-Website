import os
import re

root_dir = r'c:\Users\godly\Downloads\Design UI Concepts for CodeForge(1)\Design UI Concepts for CodeForge\tutorials'

for root, dirs, files in os.walk(root_dir):
    for file in files:
        if file.endswith('.html'):
            path = os.path.join(root, file)
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Replace CodeForge with Coding Campuz in various forms
            new_content = content.replace('CodeForge', 'Coding Campuz')
            
            if new_content != content:
                with open(path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"Updated: {path}")
