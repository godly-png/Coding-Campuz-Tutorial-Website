import requests
from bs4 import BeautifulSoup
import json
import concurrent.futures
import time

MAPPING = {
    "Data Science": "datascience/default.asp",
    "Intro to Programming": "programming/index.php",
    "Intro to HTML & CSS": "htmlcss/default.asp",
    "Bash": "bash/index.php",
    "Rust": "rust/index.php",
    "HTML": "html/default.asp",
    "CSS": "css/default.asp",
    "JavaScript": "js/default.asp",
    "SQL": "sql/default.asp",
    "Python": "python/default.asp",
    "Java": "java/default.asp",
    "PHP": "php/default.asp",
    "How To": "howto/default.asp",
    "W3.CSS": "w3css/default.asp",
    "C": "c/index.php",
    "C++": "cpp/default.asp",
    "C#": "cs/index.php",
    "Bootstrap": "bootstrap/bootstrap_ver.asp",
    "React": "react/default.asp",
    "MySQL": "mysql/default.asp",
    "MongoDB": "mongodb/index.php",
    "ASP": "asp/default.asp",
    "AI": "ai/default.asp",
    "R": "r/default.asp",
    "Go": "go/index.php",
    "Kotlin": "kotlin/index.php",
    "Swift": "swift/default.asp",
    "Sass": "sass/default.asp",
    "Vue": "vue/index.php",
    "Gen AI": "gen_ai/index.php",
    "SciPy": "python/scipy/index.php",
    "AWS": "aws/index.php",
    "Cybersecurity": "cybersecurity/index.php",
    "jQuery": "jquery/default.asp",
    "Excel": "excel/index.php",
    "XML": "xml/default.asp",
    "Django": "django/index.php",
    "NumPy": "python/numpy/default.asp",
    "Pandas": "python/pandas/default.asp",
    "Node.js": "nodejs/default.asp",
    "DSA": "dsa/index.php",
    "TypeScript": "typescript/index.php",
    "Angular": "angular/default.asp",
    "AngularJS": "angularjs/default.asp",
    "Git": "git/default.asp",
    "PostgreSQL": "postgresql/index.php"
}

BASE_URL = "https://www.w3schools.com/"

def scrape_topic(topic_name, rel_path):
    print(f"Scraping {topic_name}...")
    url = f"{BASE_URL}{rel_path}"
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
    
    try:
        response = requests.get(url, headers=headers, timeout=10)
        if response.status_code != 200:
            print(f"Failed to fetch {topic_name} (Status: {response.status_code})")
            return topic_name, {}
            
        soup = BeautifulSoup(response.content, 'html.parser')
        
        # W3Schools uses id="sidenav" for the left navigation, sometimes id="leftmenuinnerinner"
        sidebar = soup.find(id='sidenav')
        if not sidebar:
            sidebar = soup.find(id='leftmenuinnerinner')
            
        topic_data = {}
        
        if sidebar:
            current_category = "General"
            topic_data[current_category] = []
            
            # They use h2 for categories and 'a' for links
            first_h2 = sidebar.find('h2')
            if not first_h2:
                print(f"No h2 found in sidebar for {topic_name}")
                return topic_name, {}
                
            container = first_h2.parent
            last_link = None
            for child in container.children:
                if not child.name:
                    continue
                if child.name == 'h2':
                    current_category = child.text.strip()
                    topic_data[current_category] = []
                    last_link = None
                elif child.name == 'a':
                    text = child.text.strip()
                    href = child.get('href')
                    if text:
                        last_link = {
                            "title": text,
                            "link": href,
                            "children": []
                        }
                        topic_data[current_category].append(last_link)
                elif child.name == 'div' and 'tut_overview' in child.get('class', []):
                    # These are sub-links belonging to the last_link
                    for sub_a in child.find_all('a'):
                        sub_text = sub_a.text.strip()
                        sub_href = sub_a.get('href')
                        if sub_text and last_link:
                            last_link["children"].append({
                                "title": sub_text,
                                "link": sub_href
                            })
                        
            # Clean up empty categories
            topic_data = {k: v for k, v in topic_data.items() if v}
            return topic_name, topic_data
        else:
            print(f"No sidebar found for {topic_name}")
            return topic_name, {}
            
    except Exception as e:
        print(f"Error scraping {topic_name}: {str(e)}")
        return topic_name, {}

def main():
    start_time = time.time()
    final_data = {}
    
    # Use max_workers=5 to avoid hammering the server too hard but still be fast
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as executor:
        future_to_topic = {
            executor.submit(scrape_topic, name, path): name 
            for name, path in MAPPING.items()
        }
        
        for future in concurrent.futures.as_completed(future_to_topic):
            topic_name, data = future.result()
            if data:
                final_data[topic_name] = data
                
    end_time = time.time()
    print(f"Finished scraping in {end_time - start_time:.2f} seconds")
    
    output_path = "w3schools_syllabus.json"
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(final_data, f, indent=2, ensure_ascii=False)
        
    print(f"Saved extracted data to {output_path}")

if __name__ == "__main__":
    main()
