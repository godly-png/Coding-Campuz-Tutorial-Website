import React, { useState, useEffect, useRef } from 'react';
import syllabusData from '../w3schools_syllabus.json';
import { ChevronRight, ChevronDown, Code2, Search, BookOpen, Terminal, Sparkles, Layout, ChevronLeft, ArrowRight, Loader2, Info, Lightbulb, HelpCircle, Eye } from 'lucide-react';
import LiveEditor from './components/LiveEditor';
import Showcase from './components/Showcase';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import { generateLessonContent } from './contentGenerator';
import { stripHtml, decodeEntities, boldCompilerTerms, normalizeSnippet, truncateText, slugify } from './utils';
import { Toaster, toast } from 'sonner';

// We need the base directory mapping to construct accurate URLs for relative links
const URL_MAPPING = {
    "Data Science": "datascience", "Intro to Programming": "programming", "Intro to HTML & CSS": "htmlcss", "Bash": "bash", "Rust": "rust", "HTML": "html", "CSS": "css", "JavaScript": "javascript", "SQL": "sql", "Python": "python", "Java": "java", "PHP": "php", "How To": "howto", "W3.CSS": "w3css", "C": "c", "C++": "cpp", "C#": "csharp", "Bootstrap": "bootstrap5", "React": "react", "MySQL": "mysql", "MongoDB": "mongodb", "ASP": "asp", "AI": "ai", "R": "r", "Go": "go", "Kotlin": "kotlin", "Swift": "swift", "Sass": "sass", "Vue": "vue", "Gen AI": "gen_ai", "SciPy": "python/scipy", "AWS": "aws", "Cybersecurity": "cybersecurity", "jQuery": "jquery", "Excel": "excel", "XML": "xml", "Django": "django", "NumPy": "python/numpy", "Pandas": "python/pandas", "Node.js": "nodejs", "DSA": "dsa", "TypeScript": "typescript", "Angular": "angular", "AngularJS": "angularjs", "Git": "git", "PostgreSQL": "postgresql"
};

// Utilities moved to utils.js

const LESSON_FILE_PREFIXES = {
  html: 'html_',
  css: 'css_',
  javascript: 'js_',
  js: 'js_',
  react: 'react_',
  angular: 'angular_',
  angularjs: 'angularjs_',
  java: 'java_',
  python: 'python_',
  php: 'php_',
  xml: 'xml_',
  c: 'c_',
  cpp: 'cpp_',
  csharp: 'cs_',
  cs: 'cs_',
  kotlin: 'kotlin_',
  go: 'go_',
  jquery: 'jquery_',
  sql: 'sql_',
  r: 'r_',
  git: 'git_',
  bootstrap5: 'bootstrap_',
  bootstrap: 'bootstrap_',
};

const TITLE_REBRAND_MAP = {
  // General Meta
  "HOME": "Essentials Overview",
  "Introduction": "Core Concepts",
  "Basic": "Syntax Foundations",
  "Editors": "Development Environment",
  "Syllabus": "Curriculum Map",
  "Study Plan": "Learning Path",
  "Quiz": "Skills Assessment",
  "Exercises": "Interactive Practice",
  "Challenges": "Coding Sprint",
  "Interview Prep": "Career Readiness",
  "Bootcamp": "Intensive Training",
  "Certificate": "Certification Portal",
  "Summary": "Key Takeaways",
  "Examples": "Demonstration Library",
  
  // HTML Specific
  "Tag List": "Universal Tag Reference",
  "Attributes": "Element Properties",
  "Global Attributes": "Global Property Engine",
  "Browser Support": "Compatibility Metrics",
  "Events": "Event Handler Guide",
  "Colors": "Color Palette Studio",
  "Canvas": "2D Graphics & Visuals",
  "Audio/Video": "Multimedia Integration",
  "Doctypes": "Document Standards",
  "Character Sets": "Encoding Standards",
  "URL Encode": "Network Data Utility",
  "Lang Codes": "Language Standards",
  "PX to EM Converter": "Unit Scaler Tool",
  "Keyboard Shortcuts": "Efficiency Shortcuts",
  
  // CSS Specific
  "Tutorial": "Design Fundamentals",
  "Selectors": "Targeting Logic",
  "Box Model": "Box Geometry",
  "Flexbox": "Responsive Flex Layout",
  "Grid": "Advanced Grid Systems",
  "Animations": "Motion & Interactivity",
  
  // Python / Logic Specific
  "Variables": "Memory & Variables",
  "Data Types": "Data Structures",
  "Loops": "Iterative Logic",
  "Functions": "Functional Modules",
  "Classes/Objects": "Object Orientated Design",
};

const cleanTitle = (title = '', topic = '') => {
  if (!title) return '';
  let cleaned = title.trim();
  
  // Only remove topic if it's literally at the very start and redundant
  // but for the Main Heading, we actually WANT both.
  // So we'll just trim and handle it in the UI components
  return TITLE_REBRAND_MAP[cleaned] || cleaned;
};

const NON_EXECUTABLE_KEYWORDS = [
  'quiz', 'exercise', 'certificate', 'syllabus', 'study plan', 
  'bootcamp', 'summary', 'reference', 'interview prep', 'exam',
  'glossary', 'browser support', 'converter', 'shortcuts', 'home',
  'introduction', 'intro', 'overview', 'history', 'why use', 'get started', 
  'conclusion', 'takeaways'
];

const TOKEN_BANK = {
  html: ['a', 'img', 'p', 'div', 'span', 'ul', 'li', 'table', 'form', 'input', 'button', 'video'],
  css: ['color', 'margin', 'padding', 'display', 'flex', 'grid', 'border', 'background', 'width', 'height', 'font-size'],
  javascript: ['let', 'const', 'function', 'if', 'for', 'return', 'document', 'addEventListener', 'map', 'filter', 'classList'],
  js: ['let', 'const', 'function', 'if', 'for', 'return', 'document', 'addEventListener', 'map', 'filter', 'classList'],
  react: ['useState', 'useEffect', 'props', 'state', 'div', 'button', 'input', 'component', 'render', 'jsx'],
  angular: ['component', 'ngIf', 'ngFor', 'service', 'module', 'pipe', 'input', 'output', 'injectable', 'signal'],
  xml: ['element', 'attribute', 'root', 'node', 'xmlns', 'tag', 'child', 'parent'],
  python: ['print', 'def', 'if', 'for', 'while', 'list', 'dict', 'import', 'class', 'return'],
  java: ['class', 'public', 'static', 'void', 'String', 'int', 'System', 'println', 'return'],
  c: ['printf', 'int', 'main', 'char', 'if', 'for', 'while', 'return', 'scanf'],
  cpp: ['cout', 'int', 'main', 'string', 'vector', 'if', 'for', 'while', 'return'],
  php: ['echo', '$name', 'function', 'array', 'if', 'foreach', 'class', 'return'],
  go: ['package', 'fmt', 'func', 'var', 'if', 'for', 'switch', 'range', 'return'],
  kotlin: ['fun', 'val', 'var', 'println', 'class', 'when', 'listOf', 'return'],
  jquery: ['$', 'click', 'hide', 'show', 'text', 'html', 'val', 'append', 'addClass', 'on'],
  sql: ['SELECT', 'FROM', 'WHERE', 'INSERT', 'UPDATE', 'DELETE', 'JOIN', 'ORDER', 'GROUP'],
};

const buildLocalLessonCandidates = (baseDir, title, link) => {
  const candidates = [];
  const rawLink = (link || '').split(/[?#]/)[0].split('/').pop()?.replace(/\.(asp|php)$/i, '') || '';
  const prefix = LESSON_FILE_PREFIXES[baseDir] || `${baseDir}_`;

  if (rawLink) {
    let normalized = rawLink;
    if (normalized.startsWith(prefix)) {
      normalized = normalized.slice(prefix.length);
    }
    if (normalized.startsWith('challenges_')) {
      normalized = `${normalized.slice('challenges_'.length)}-challenge`;
    } else if (normalized.startsWith('exercise_')) {
      normalized = `${normalized.slice('exercise_'.length)}-exercise`;
    }
    candidates.push(`${normalized.replace(/_/g, '-')}.html`);
  }

  if (title) {
    const topicPrefix = slugify(baseDir).replace(/-/g, '');
    const titleSlug = slugify(title)
      .replace(new RegExp(`^${topicPrefix}-?`), '')
      .replace(/^code-challenge$/, '');

    if (titleSlug) {
      candidates.push(`${titleSlug}.html`);
    }
  }

  return [...new Set(candidates.filter(Boolean))];
};

const extractCodeTokens = (code = '', topic = '') => {
  const normalizedTopic = topic.toLowerCase();
  const htmlLikeTopics = ['html', 'xml', 'react', 'angular'];

  if (htmlLikeTopics.includes(normalizedTopic)) {
    const tagMatches = [...code.matchAll(/<\s*([a-zA-Z][\w-]*)/g)].map((match) => match[1]);
    return [...new Set(tagMatches)];
  }

  const stopWords = new Set(['true', 'false', 'null', 'undefined', 'new', 'this']);
  const wordMatches = [...code.matchAll(/\b([A-Za-z_$][A-Za-z0-9_$]*)\b/g)]
    .map((match) => match[1])
    .filter((token) => !stopWords.has(token.toLowerCase()));

  return [...new Set(wordMatches)];
};

const buildLessonQuiz = (lessonPractice, activeLesson, activeTopic) => {
  if (!activeLesson?.title || !lessonPractice?.code) return null;

  const topicKey = activeTopic.toLowerCase();
  const codeTokens = extractCodeTokens(`${lessonPractice.syntax || ''}\n${lessonPractice.code || ''}`, topicKey);
  const correctAnswer =
    codeTokens[0] ||
    lessonPractice.explanation?.[0]?.match(/<([^>\s/]+)/)?.[1] ||
    activeLesson.title.split(/\s+/).slice(-1)[0];

  if (!correctAnswer) return null;

  const distractors = [
    ...codeTokens.filter((token) => token !== correctAnswer),
    ...(TOKEN_BANK[topicKey] || []),
  ]
    .filter((token, index, array) => token !== correctAnswer && array.indexOf(token) === index)
    .slice(0, 3);

  if (distractors.length < 3) return null;

  return {
    prompt: `Which ${['html', 'xml', 'react', 'angular'].includes(topicKey) ? 'tag or keyword' : 'keyword'} is central to "${activeLesson.title}"?`,
    snippet: truncateText(lessonPractice.task || lessonPractice.explanation?.[0] || normalizeSnippet(lessonPractice.code), 180),
    correctAnswer,
    options: [correctAnswer, ...distractors].sort((a, b) => a.localeCompare(b)),
  };
};

const buildSpecificTask = (lessonTitle = '', lessonPractice = {}, activeTopic = '') => {
  const topicKey = activeTopic.toLowerCase();
  const codeTokens = extractCodeTokens(`${lessonPractice.syntax || ''}\n${lessonPractice.code || ''}`, topicKey);
  const firstToken = codeTokens[0];
  const secondToken = codeTokens[1];
  const cleanTitle = lessonTitle.replace(/^(html|css|javascript|js|react|angular|xml|python|java|php|go|kotlin|jquery|c\+\+|c#|c)\s+/i, '');

  if (['html', 'xml'].includes(topicKey) && firstToken) {
    return `Update the ${firstToken} element in this ${cleanTitle} example, then run it and confirm the preview changes.`;
  }

  if (topicKey === 'css' && firstToken) {
    return `Change the ${firstToken} style in this ${cleanTitle} example, then run it and compare the visual result.`;
  }

  if (['javascript', 'js', 'react', 'angular', 'jquery'].includes(topicKey) && firstToken) {
    return `Edit the ${firstToken}${secondToken ? ` and ${secondToken}` : ''} logic for this ${cleanTitle} task, then run it and verify the behavior.`;
  }

  if (firstToken) {
    return `Modify ${firstToken}${secondToken ? ` or ${secondToken}` : ''} in this ${cleanTitle} exercise, then run the code and check the output.`;
  }

  return `Complete the ${cleanTitle} task, run the code, and verify the result.`;
};

export default function App() {
  // Definitive data normalization
  const data = syllabusData?.default || syllabusData || {};
  const topics = Object.keys(data);
  
  // Diagnostic log
  useEffect(() => {
     console.log("App Component Mounting...");
     console.log("Topics available:", topics.length);
  }, [topics.length]);

  const [activeTopic, setActiveTopic] = useState(() => {
    // Default to the first topic available to ensure the 'first button' is active on load
    return topics[0] || '';
  });
  
  const [activeLesson, setActiveLesson] = useState(null); 
  const [expandedCategory, setExpandedCategory] = useState('');
  const [expandedSubCategory, setExpandedSubCategory] = useState('');
  const [structuredContent, setStructuredContent] = useState([]);
  const [loadingContent, setLoadingContent] = useState(false);
  const [lessonPractice, setLessonPractice] = useState(null);
  const [selectedQuizOption, setSelectedQuizOption] = useState('');
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [renderError, setRenderError] = useState(null);
  
  // -- AUTH & PROGRESS STATE --
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('codingcampuz_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [view, setView] = useState('tutorial'); // 'tutorial' | 'dashboard'
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('codingcampuz_progress');
    return saved ? JSON.parse(saved) : {};
  });
  
  // Ref for auto-scrolling TopNav
  const topNavRef = useRef(null);

  const flatStudyPath = React.useMemo(() => {
    const path = [];
    const activeData = data[activeTopic] || {};
    
    Object.keys(activeData).forEach(category => {
      const categoryLinks = activeData[category] || [];
      if (Array.isArray(categoryLinks)) {
        categoryLinks.forEach(item => {
          path.push(item);
          if (item.children && Array.isArray(item.children)) {
            item.children.forEach(child => path.push(child));
          }
        });
      }
    });
    return path;
  }, [activeTopic, data]);

  const markLessonCompleted = (lesson, topic) => {
    if (!lesson) return;
    const progressId = `${topic}_${lesson.title}`.replace(/\s+/g, '_');
    if (!progress[progressId]) {
      setProgress(prev => ({
        ...prev,
        [progressId]: {
          id: progressId,
          title: lesson.title,
          topic: topic,
          link: lesson.link,
          status: 'completed',
          completedAt: new Date().toISOString()
        }
      }));
      toast.success("Lesson Mastery Increased!", {
        description: `You've completed ${lesson.title} in ${topic}.`
      });
    }
  };

  const handleNext = () => {
    if (!activeLesson) return;
    
    // Auto-complete the current lesson when moving forward
    markLessonCompleted(activeLesson, activeTopic);

    const currentIndex = flatStudyPath.findIndex(l => l.link === activeLesson.link && l.title === activeLesson.title);
    if (currentIndex !== -1 && currentIndex < flatStudyPath.length - 1) {
      setActiveLesson(flatStudyPath[currentIndex + 1]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (!activeLesson) return;
    const currentIndex = flatStudyPath.findIndex(l => l.link === activeLesson.link && l.title === activeLesson.title);
    if (currentIndex > 0) {
      setActiveLesson(flatStudyPath[currentIndex - 1]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeData = data[activeTopic] || {};
  
  // Set the first lesson as default when topic changes
  useEffect(() => {
    const categories = Object.keys(activeData);
    if (categories.length > 0) {
      setExpandedCategory(categories[0]); // Set first category expanded
      const currentCategoryLinks = activeData[categories[0]];
      if (Array.isArray(currentCategoryLinks) && currentCategoryLinks.length > 0) {
        setActiveLesson(currentCategoryLinks[0]);
      }
    } else {
      setActiveLesson(null);
      setExpandedCategory('');
      setExpandedSubCategory('');
    }
  }, [activeTopic]);

  // Sync sidebar expansion with activeLesson (especially for Next/Prev navigation)
  useEffect(() => {
    if (activeLesson && activeData) {
      for (const cat of Object.keys(activeData)) {
        const lessons = activeData[cat];
        const isChild = lessons.some(l => 
          l.link === activeLesson.link || 
          (l.children && l.children.some(c => c.link === activeLesson.link))
        );
        if (isChild) {
          setExpandedCategory(cat);
          break;
        }
      }
    }
  }, [activeLesson, activeData]);

  // Fetch and Parse content into structured blocks
  useEffect(() => {
    if (!activeLesson || !activeLesson.link) return;
    
    const fetchAndParse = async () => {
      setLoadingContent(true);
      setStructuredContent([]);
      setLessonPractice(null);
      
      try {
        const baseDir = URL_MAPPING[activeTopic] || activeTopic?.toLowerCase() || '';
        const candidates = buildLocalLessonCandidates(baseDir, activeLesson.title, activeLesson.link);
        let html = '';

        for (const candidate of candidates) {
          const res = await fetch(`tutorials/${baseDir}/${candidate}`);
          if (res.ok) {
            html = await res.text();
            break;
          }
        }
        
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const mainContent = doc.body;
        
        const isSPAIndex = html.includes('id="root"') || html.includes('src="/src/main.jsx"');
        
        if (!mainContent || !html.trim() || isSPAIndex) {
          // Generate rich beginner-friendly content ONLY if a file is truly missing (fallback)
          const generatedBlocks = generateLessonContent(activeTopic, activeLesson.title);
          setStructuredContent(generatedBlocks);
          const firstCode = generatedBlocks.find(b => b.type === 'compiler');
          if (firstCode) {
            setLessonPractice({ title: activeLesson.title, code: firstCode.code, task: `Practice ${activeLesson.title}` });
          }
          return;
        }

        // --- REBRANDING & PROMO SCRUBBING ---
        // Remove specific "Get Certified", "Track Progress", or "Sign up" promotional/tracking panels
        mainContent.querySelectorAll('div, section, p, a, h2').forEach(el => {
          const text = el.innerText || '';
          const forbidden = [
            'Get certified', 
            'Kickstart your career', 
            'W3Schools Study Group', 
            'Track Your Progress',
            'Log in to track',
            'Sign up for a better',
            'Create your own personal website'
          ];
          
          if (forbidden.some(word => text.includes(word))) {
            el.remove();
          }
        });

        // Remove broken checkmark images/branding icons
        mainContent.querySelectorAll('img').forEach(img => {
          const alt = img.getAttribute('alt')?.toLowerCase() || '';
          if (alt.includes('checkmark') || alt.includes('w3schools')) {
            img.remove();
          }
        });

        // Global String Replacement: Replace W3Schools with Coding Campuz and rebranding buttons
        let rebrandedHtml = mainContent.innerHTML
          .replace(/W3Schools\.com/gi, 'CodingCampuz.com')
          .replace(/W3Schools/gi, 'Coding Campuz')
          .replace(/Sign Up »/gi, 'Get Started');
          
        mainContent.innerHTML = rebrandedHtml;

        // Clean up remaining junk
        mainContent.querySelectorAll('.w3-clear, script, noscript, .adsbygoogle, .nextprev, .nav-buttons, div[id*="ad"], .w3-right.w3-hide-small, .w3-btn.w3-margin-bottom, .w3-example + br, .w3-container.w3-padding-32, #google_translate_element, .w3-social-icons').forEach(el => el.remove());
        
        // Remove "Try it Yourself" containers that are empty or redundant
        mainContent.querySelectorAll('.try-box').forEach(box => {
          if (!box.querySelector('pre')) box.remove();
        });
        
        // Ensure no external W3Schools links are visible in footer-like areas
        mainContent.querySelectorAll('a').forEach(a => {
          if (a.href.includes('w3schools.com')) {
            a.removeAttribute('href');
            a.style.cursor = 'default';
          }
        });

        const blocks = [];
        let currentSectionTitle = '';

        // Improved parsing loop to catch ALL examples
        Array.from(mainContent.children).forEach((node) => {
          if (node.tagName === 'H1') return;

          // Intro paragraph (first P)
          if (node.tagName === 'P' && blocks.length === 0) {
            blocks.push({ type: 'intro', content: node.outerHTML });
            return;
          }

          // Section Header (Subtitle)
          if (['H2', 'H3'].includes(node.tagName)) {
            currentSectionTitle = stripHtml(node.textContent || '');
            blocks.push({ type: 'section_header', content: node.outerHTML });
            return;
          }

          // UNIVERSAL COMPILER DETECTION
          const codeElements = node.querySelectorAll('pre, code, .w3-code, .w3-example, .try-box');
          const isDirectCode = ['PRE', 'CODE'].includes(node.tagName) || node.classList.contains('w3-code') || node.classList.contains('try-box');
          
          let compilersAdded = 0;

          if (isDirectCode || codeElements.length > 0) {
            const lessonLower = (activeLesson?.title || '').toLowerCase();
            const topicLower = (activeTopic || '').toLowerCase();
            const isMetaPage = NON_EXECUTABLE_KEYWORDS.some(k => lessonLower.includes(k.toLowerCase())) ||
                              ['intro to programming', 'general information'].includes(topicLower);

            if (!isMetaPage) {
              const targets = isDirectCode ? [node] : Array.from(codeElements);
              
              targets.forEach((target, idx) => {
                let code = '';
                if (target.classList.contains('try-box')) {
                  code = decodeEntities(target.querySelector('pre')?.innerHTML || '');
                } else {
                  const innerCode = target.querySelector('code') || target;
                  code = decodeEntities(innerCode.innerHTML || '').replace(/<[^>]+>/g, '');
                }

                if (code.trim() && code.trim().length > 5) {
                  blocks.push({ 
                    type: 'compiler', 
                    code: code.trim(), 
                    title: boldCompilerTerms(`${activeTopic}: ${currentSectionTitle || activeLesson.title} — LIVE ${idx > 0 ? '#' + (idx + 1) : ''}`)
                  });
                  compilersAdded++;
                }
              });
              
              // If ANY compilers were added from this node, or it's a dedicated code container, 
              // we treat it as fully handled and skip the "text" generation for it.
              if (compilersAdded > 0 || isDirectCode || node.classList.contains('w3-example') || node.classList.contains('w3-code')) {
                return;
              }
            }
          }

          if (node.classList.contains('nav-buttons')) return;

          // Regular content blocks - only add as text if not fully handled as compiler(s)
          if (['P', 'UL', 'OL', 'TABLE', 'H3', 'H4', 'H5', 'DIV', 'SECTION'].includes(node.tagName)) {
            blocks.push({ type: 'text', content: node.outerHTML });
          }
        });

        setStructuredContent(blocks);
        
        // --- VISUAL SHOWCASE INJECTION ---
        const title = activeTopic + ' ' + (activeLesson?.title || '');
        const showcaseBlock = (variant, sTitle, sDesc) => ({ type: 'showcase', variant, title: sTitle, description: sDesc });

        if (title.includes('Background') || title.includes('Image')) {
          blocks.splice(1, 0, showcaseBlock('glass', 'Modern Image Layouts', 'Advanced background blur and layering techniques for premium UI.'));
        } else if (title.includes('Gradient')) {
          blocks.splice(1, 0, showcaseBlock('gradient', 'Color Interactivity', 'Dynamic flowing gradients that create movement and depth.'));
        } else if (title.includes('Shadow')) {
          blocks.splice(1, 0, showcaseBlock('shadow', 'Depth & Elevation', 'Mastering box-shadows to create a professional 3D layering effect.'));
        } else if (title.includes('Border') || title.includes('Outline')) {
          blocks.splice(1, 0, showcaseBlock('border', 'The Art of Borders', 'Visualizing solid, dashed, and multi-layered border styles.'));
        } else if (title.includes('Margin') || title.includes('Padding') || title.includes('Spacing')) {
          blocks.splice(1, 0, showcaseBlock('spacing', 'The Box Model Geometry', 'Visualizing the invisible relationships between Margin, Padding, and Content.'));
        } else if (title.includes('Box Model') || title.includes('Layout')) {
          blocks.splice(1, 0, showcaseBlock('layout', 'Structuring the Web', 'Understanding semantic layouts and container anatomy.'));
        } else if (title.includes('Flex') || title.includes('Grid') || title.includes('Align')) {
          blocks.splice(1, 0, showcaseBlock('flex', 'Responsive Flow', 'Visualizing how elements automatically adapt and align to their containers.'));
        } else if (title.includes('Animation') || title.includes('Transition') || title.includes('Transform')) {
          blocks.splice(1, 0, showcaseBlock('animation', 'Interactivity & Motion', 'Demonstrating how state changes and movement bring life to a UI.'));
        }

        setStructuredContent(blocks);
        
        // Populate lessonPractice for the Quiz using the first compiler block
        const firstCompiler = blocks.find(b => b.type === 'compiler');
        if (firstCompiler) {
          setLessonPractice({
            title: activeLesson.title,
            code: firstCompiler.code,
            task: buildSpecificTask(activeLesson.title, { code: firstCompiler.code }, activeTopic)
          });
        }

      } catch (err) {
        console.error("Content Parsing Error:", err);
        // Even on error, generate content so the user always sees something educational
        const generatedBlocks = generateLessonContent(activeTopic, activeLesson.title);
        setStructuredContent(generatedBlocks);
        const firstCode = generatedBlocks.find(b => b.type === 'compiler');
        if (firstCode) {
          setLessonPractice({ title: activeLesson.title, code: firstCode.code, task: `Practice ${activeLesson.title}` });
        }
      } finally {
        setLoadingContent(false);
      }
    };
    
    fetchAndParse();
  }, [activeLesson, activeTopic]);

  useEffect(() => {
    setSelectedQuizOption('');
    setQuizSubmitted(false);
  }, [activeLesson?.link, activeLesson?.title]);

  const lessonQuiz = buildLessonQuiz(lessonPractice, activeLesson, activeTopic);
  const isQuizCorrect = lessonQuiz && selectedQuizOption === lessonQuiz.correctAnswer;

  useEffect(() => {
    if (quizSubmitted && isQuizCorrect && activeLesson) {
      markLessonCompleted(activeLesson, activeTopic);
    }
  }, [quizSubmitted, isQuizCorrect]);

  const scrollNav = (direction) => {
    if (topNavRef.current) {
      topNavRef.current.scrollBy({ left: direction * 300, behavior: 'smooth' });
    }
  };


  return (
    <div className="flex flex-col h-screen bg-white text-slate-900 font-sans overflow-hidden">
      
      {/* 1. TOP NAVIGATION BAR (W3Schools Style) */}
      <nav className="h-16 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-4 shrink-0 z-20 shadow-md">
        
        <div className="flex items-center h-full">
          {/* Logo Area */}
          <div className="flex items-center pl-4 shrink-0 h-full">
            <div className="flex flex-col leading-none cursor-pointer hover:scale-105 transition-transform duration-300">
              <span className="text-[#4FAEFF] text-2xl font-black tracking-tighter uppercase">Coding</span>
              <span className="text-[#4FAEFF] text-2xl font-black tracking-tighter uppercase">Campuz</span>
            </div>
          </div>
          
          {user ? (
            <div className="flex items-center h-full">
              <button 
                onClick={() => { setView('dashboard'); window.scrollTo(0,0); }}
                className={`ml-4 flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest transition-all ${view === 'dashboard' ? 'bg-[#4FAEFF] text-white shadow-lg shadow-[#4FAEFF]/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
              >
                <Layout size={14} /> My Learnings
              </button>
              
              <button 
                onClick={() => setView('tutorial')}
                className={`ml-2 flex items-center gap-2 px-5 py-2 rounded-full text-[13px] font-black uppercase tracking-[0.15em] transition-all ${view === 'tutorial' ? 'bg-[#4FAEFF] text-white shadow-lg shadow-[#4FAEFF]/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
              >
                <BookOpen size={16} /> Explore
              </button>
            </div>
          ) : (
            <button 
              onClick={() => { setView('dashboard'); window.scrollTo(0,0); }}
              className="ml-4 flex items-center gap-3 px-8 py-3 bg-[#4FAEFF] hover:bg-[#3498cb] text-white rounded-full text-[12px] font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-[#4FAEFF]/30"
            >
              Join Coding Campuz
            </button>
          )}
        </div>

        {/* Scrollable Languages Navigation */}
        <div className="flex-1 overflow-hidden relative flex items-center h-full px-4 group/topnav">
          
          <button 
            onClick={() => scrollNav(-1)} 
            className="absolute left-0 z-10 p-1 bg-slate-900 text-slate-400 hover:text-white opacity-0 group-hover/topnav:opacity-100 transition-opacity"
          >
            <ChevronLeft size={20} />
          </button>

          <ul ref={topNavRef} className="flex items-center gap-8 overflow-x-auto custom-scrollbar-hidden whitespace-nowrap h-full px-8 scroll-smooth">
            {topics.map(topic => (
              <li key={topic} className="flex-shrink-0 h-full flex items-center">
                <button
                  onClick={() => setActiveTopic(topic)}
                  className={`py-2 text-[15px] font-black tracking-widest transition-all duration-300 border-b-4 ${
                    activeTopic === topic 
                      ? 'border-[#4FAEFF] text-[#4FAEFF] scale-110' 
                      : 'border-transparent text-slate-400 hover:text-white hover:border-slate-500'
                  }`}
                >
                  {topic.toUpperCase()}
                </button>
              </li>
            ))}
          </ul>
          
          <button 
            onClick={() => scrollNav(1)} 
            className="absolute right-0 z-10 p-1 bg-slate-900 text-slate-400 hover:text-white opacity-0 group-hover/topnav:opacity-100 transition-opacity"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        
        {/* 2. LEFT SIDEBAR (Syllabus for the active language) */}
        <aside className="w-64 md:w-72 bg-slate-50 border-r border-slate-200 overflow-y-auto shrink-0 custom-scrollbar pb-10">
          <div className="p-4 pt-6">
            <h2 className="text-2xl font-black text-slate-900 mb-8 tracking-tight">{activeTopic} <span className="font-light text-slate-500">Tutorial</span></h2>
            
            <div className="space-y-4">
              {Object.entries(activeData).map(([category, links]) => {
                const isExpanded = expandedCategory === category;
                return (
                  <div key={category} className="mb-2">
                    <button 
                      onClick={() => setExpandedCategory(isExpanded ? '' : category)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${isExpanded ? 'bg-[#4FAEFF]/10 text-[#4FAEFF] shadow-sm' : 'hover:bg-slate-50 text-slate-700'}`}
                    >
                      <span className="text-sm font-bold tracking-tight">
                        {category}
                      </span>
                      {isExpanded ? <ChevronDown size={14} className="text-[#4FAEFF]" /> : <ChevronRight size={14} className="text-slate-400" />}
                    </button>
                    
                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-[2000px] opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                      <ul className="space-y-0.5 border-l border-slate-200 ml-4 pl-2">
                        {links.map((link, idx) => {
                          const hasChildren = link.children && link.children.length > 0;
                          const isSubExpanded = expandedSubCategory === link.title;
                          
                          return (
                            <li key={idx} className="mb-0.5">
                              <div className="flex items-center w-full group/sub">
                                <button
                                  onClick={() => {
                                    setActiveLesson(link);
                                    if (hasChildren) setExpandedSubCategory(isSubExpanded ? '' : link.title);
                                  }}
                                  className={`flex-1 text-left px-3 py-2.5 rounded-xl text-[14px] transition-all duration-200 ${
                                    activeLesson?.title === link.title
                                      ? 'bg-[#4FAEFF]/10 text-[#4FAEFF] font-black shadow-sm'
                                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                  }`}
                                >
                                  {link.title}
                                </button>
                                {hasChildren && (
                                  <button 
                                    onClick={() => setExpandedSubCategory(isSubExpanded ? '' : link.title)}
                                    className="p-1.5 text-slate-400 hover:text-[#4FAEFF] hover:bg-slate-100 rounded transition-colors"
                                  >
                                    {isSubExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                                  </button>
                                )}
                              </div>
                              
                              {hasChildren && (
                                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isSubExpanded ? 'max-h-[1000px] opacity-100 mt-1 mb-2' : 'max-h-0 opacity-0'}`}>
                                  <ul className="pl-4 space-y-0.5 border-l border-slate-200 ml-2">
                                    {link.children.map((child, cIdx) => (
                                      <li key={cIdx}>
                                        <button
                                          onClick={() => setActiveLesson(child)}
                                          className={`w-full text-left px-3 py-2 text-[13px] rounded-lg transition-colors duration-200 ${
                                            activeLesson?.title === child.title
                                              ? 'bg-[#4FAEFF]/10 text-[#4FAEFF] font-bold'
                                              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                                          }`}
                                        >
                                          {cleanTitle(child.title, activeTopic)}
                                        </button>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {Object.keys(activeData).length === 0 && (
              <div className="text-sm text-slate-500 italic mt-10 text-center">
                No syllabus data available for this topic.
              </div>
            )}
          </div>
        </aside>

        {/* 3. MAIN CONTENT AREA (Mock Tutorial Reader) */}
        <main className="flex-1 overflow-y-auto bg-white p-6 md:p-12 custom-scrollbar relative scroll-smooth">
          
          <div className="max-w-4xl mx-auto pb-32">
            
            {/* Main Title */}
            <div className="mb-10">
              <div className="flex items-center gap-3 text-[#4FAEFF] text-[13px] font-black uppercase tracking-[0.25em] mb-6">
                {activeTopic} <ChevronRight size={18} className="text-slate-300" /> {activeLesson?.title}
              </div>
              <h1 
                className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter break-words"
                dangerouslySetInnerHTML={{ __html: boldCompilerTerms(activeLesson?.title?.toLowerCase()?.includes(activeTopic?.toLowerCase()) ? activeLesson?.title : `${activeTopic} ${activeLesson?.title || ''}`) }}
              />
              <div className="h-2 w-24 bg-[#4FAEFF] mt-8 rounded-full"></div>
            </div>

            {/* Pagination Controls Top */}
            <div className="flex flex-wrap justify-between items-center bg-slate-50 border border-slate-200 p-4 rounded-xl mb-12">
              <button 
                onClick={handlePrev}
                disabled={!flatStudyPath.length || (activeLesson && flatStudyPath[0].link === activeLesson.link)}
                className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed border border-slate-200 text-slate-700 rounded-lg transition-colors text-sm font-medium shadow-sm"
              >
                <ChevronLeft size={16} /> Previous
              </button>
              <button 
                onClick={handleNext}
                disabled={!flatStudyPath.length || (activeLesson && flatStudyPath[flatStudyPath.length - 1].link === activeLesson.link)}
                className="flex items-center gap-2 px-4 py-2 bg-[#4FAEFF] hover:bg-[#3498cb] disabled:opacity-30 disabled:cursor-not-allowed text-white rounded-lg transition-colors text-sm font-medium shadow-sm"
              >
                Next <ChevronRight size={16} />
              </button>
            </div>

            {/* Structured Content Parser Loop */}
            {loadingContent ? (
              <div className="flex flex-col items-center justify-center p-20">
                <Loader2 size={48} className="animate-spin mb-4 text-[#4FAEFF]" />
                <p className="font-medium tracking-widest uppercase text-sm animate-pulse text-slate-500 text-center leading-relaxed">
                  Loading Tutorial Content...<br/>
                  <span className="text-[10px] opacity-70 tracking-[0.2em]">Preparing Sandbox Workspace</span>
                </p>
              </div>
            ) : structuredContent.length > 0 ? (
              <div className="space-y-10">
                {structuredContent.map((block, i) => {
                  if (block.type === 'intro') {
                    return (
                      <div key={i} className="relative">
                        <div className="absolute -left-6 top-0 bottom-0 w-1 bg-[#4FAEFF]/30 rounded-full" />
                        <div 
                          className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium italic"
                          dangerouslySetInnerHTML={{ __html: block.content }}
                        />
                      </div>
                    );
                  }

                  if (block.type === 'showcase') {
                    return (
                      <Showcase 
                        key={i}
                        type={block.variant}
                        title={block.title}
                        description={block.description}
                      />
                    );
                  }

                  if (block.type === 'note') {
                    return (
                      <div key={i} className={`flex gap-4 p-5 rounded-xl border ${block.variant === 'note' ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-[#4FAEFF]/10 border-[#4FAEFF]/20 text-slate-700'}`}>
                        <div className="shrink-0 mt-1">
                          {block.variant === 'note' ? <Lightbulb className="text-amber-500" /> : <Info className="text-[#4FAEFF]" />}
                        </div>
                        <div className="text-sm leading-loose w3-imported-content" dangerouslySetInnerHTML={{ __html: block.content }} />
                      </div>
                    );
                  }

                  if (block.type === 'section_header') {
                    return (
                      <div className="pt-8 border-t border-slate-100 first:border-0 first:pt-0">
                         <div dangerouslySetInnerHTML={{ __html: boldCompilerTerms(block.content) }} />
                      </div>
                    );
                  }

                  if (block.type === 'compiler' || block.type === 'code_block') {
                    return (
                      <LiveEditor
                        key={i}
                        initialCode={block.code}
                        language={block.language || activeTopic.toLowerCase()}
                        title={boldCompilerTerms(block.title || (block.type === 'code_block' ? 'Syntax Overview' : 'Interactive Compiler Sandbox'))}
                        readOnly={block.type === 'code_block'}
                      />

                    );
                  }


                  return (
                    <div 
                      key={i} 
                      className="w3-imported-content" 
                      dangerouslySetInnerHTML={{ __html: block.content }} 
                    />
                  );
                })}

                {lessonQuiz && (
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 mt-20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                      <HelpCircle size={120} />
                    </div>
                    <div className="flex items-center gap-2 text-[#4FAEFF] font-bold text-xs uppercase tracking-widest mb-4">
                      <HelpCircle size={16} /> Knowledge Check
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 mb-6">{activeLesson?.title} Quiz</h3>
                    <div className="p-6 bg-white border border-slate-200 rounded-xl mb-6 shadow-sm">
                      <p className="text-slate-600 mb-4">{lessonQuiz.prompt}</p>
                      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 text-sm font-mono mb-6 overflow-x-auto">
                        {lessonQuiz.snippet}
                      </div>
                      <div className="space-y-3">
                        {lessonQuiz.options.map((opt, idx) => {
                          const isSelected = selectedQuizOption === opt;
                          const isCorrectOption = quizSubmitted && opt === lessonQuiz.correctAnswer;
                          const isWrongSelection = quizSubmitted && isSelected && opt !== lessonQuiz.correctAnswer;

                          return (
                            <button
                              key={idx}
                              onClick={() => {
                                setSelectedQuizOption(opt);
                                setQuizSubmitted(false);
                              }}
                              className={`w-full text-left p-4 rounded-lg border text-slate-700 text-sm transition-all flex justify-between items-center group ${
                                isCorrectOption
                                  ? 'border-emerald-400 bg-emerald-50'
                                  : isWrongSelection
                                    ? 'border-rose-300 bg-rose-50'
                                    : isSelected
                                      ? 'border-sky-300 bg-sky-50'
                                      : 'border-slate-100 hover:border-sky-300 hover:bg-sky-50'
                              }`}
                            >
                              {opt}
                              <div className={`w-5 h-5 rounded-full border ${
                                isCorrectOption
                                  ? 'border-emerald-500 bg-emerald-500'
                                  : isSelected
                                    ? 'border-indigo-400 bg-indigo-400'
                                    : 'border-slate-200 group-hover:border-indigo-400'
                              }`} />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        onClick={() => setQuizSubmitted(true)}
                        disabled={!selectedQuizOption}
                        className="px-6 py-2 bg-slate-900 text-white font-bold rounded-lg text-sm hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Submit Answer
                      </button>
                      {quizSubmitted && (
                        <p className={`text-sm font-medium ${isQuizCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {isQuizCorrect
                            ? `Correct. This content matches "${lessonQuiz.correctAnswer}".`
                            : `Not quite. The correct subtitle is "${lessonQuiz.correctAnswer}".`}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-20 text-slate-300">
                <BookOpen size={64} className="mb-6 opacity-20" />
                <p className="font-medium">Select a lesson from the sidebar to begin your journey.</p>
              </div>
            )}

            {/* Pagination Controls Bottom - Functional & Stunning! */}
            {!loadingContent && structuredContent.length > 0 && (
              <div className="mt-20 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
                <button 
                  onClick={handlePrev}
                  disabled={!flatStudyPath.length || (activeLesson && flatStudyPath[0].link === activeLesson.link)}
                  className="w-full md:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-2xl transition-all font-bold border border-slate-200 shadow-sm disabled:opacity-30 disabled:cursor-not-allowed group"
                >
                  <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                  <div className="text-left">
                    <div className="text-[10px] uppercase opacity-50 tracking-tighter">Previous Lesson</div>
                    <div className="text-sm">Go Back</div>
                  </div>
                </button>
                <button 
                  onClick={handleNext}
                  disabled={!flatStudyPath.length || (activeLesson && flatStudyPath[flatStudyPath.length - 1].link === activeLesson.link)}
                  className="w-full md:w-auto flex items-center justify-center gap-3 px-10 py-4 bg-[#4FAEFF] hover:bg-[#3498cb] text-white rounded-2xl transition-all font-bold shadow-sky-200 shadow-xl group disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <div className="text-right">
                    <div className="text-[10px] uppercase opacity-70 tracking-tighter">Next Up</div>
                    <div className="text-sm">Continue Learning</div>
                  </div>
                  <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </div>
        </main>

      </div>

      {/* Internal CSS to override W3Schools inherent class colors and force them into our stunning Dark Mode! */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar-hidden::-webkit-scrollbar {
          display: none;
        }
        .custom-scrollbar-hidden {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
        
        /* OVERRIDE W3SCHOOLS STYLES FOR LIGHT MODE */
        .w3-imported-content h1, .w3-imported-content h2, .w3-imported-content h3 {
          color: #0f172a !important; /* slate-900 */
          border-bottom: 1px solid #e2e8f0; /* slate-200 */
          padding-bottom: 0.5rem;
          margin-bottom: 1.5rem;
        }
        .w3-imported-content p, .w3-imported-content li {
          color: #334155 !important; /* slate-700 */
        }
        .w3-imported-content .w3-example {
          background-color: #f8fafc !important; /* slate-50 */
          border: 1px solid #e2e8f0 !important;
          border-radius: 0.75rem !important;
          padding: 1.25rem !important;
          margin: 1.5rem 0 !important;
          box-shadow: 0 1px 2px 0 rgba(79, 174, 255, 0.45);
        }
        .w3-imported-content .w3-code {
          background-color: #ffffff !important; 
          color: #334155 !important; 
          border-left: 4px solid #4FAEFF !important; 
          border-top: 1px solid #e2e8f0 !important;
          border-right: 1px solid #e2e8f0 !important;
          border-bottom: 1px solid #e2e8f0 !important;
          padding: 1rem !important;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 0.875rem;
        }
        .w3-imported-content a {
          color: #4FAEFF !important; 
          text-decoration: none;
        }
        .w3-imported-content a:hover {
          text-decoration: underline;
        }
        .w3-imported-content .w3-panel.w3-info {
          background-color: #e0f2fe !important; /* sky-100 */
          color: #0369a1 !important; /* sky-700 */
          border-left: 4px solid #4FAEFF !important;
          border-radius: 0.5rem;
          padding: 1rem;
          margin: 1.5rem 0;
        }
      `}} />

      {/* Subtle Debug Indicator */}
      <div className="fixed bottom-4 right-4 z-50 pointer-events-none opacity-20 hover:opacity-100 transition-opacity">
        <div className="bg-slate-900 text-white text-[10px] font-mono px-3 py-1 rounded-full shadow-lg flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Coding Campuz Live v1.2 | Port {window.location.port}
        </div>
      </div>
      {/* Optional Auth / Gated Dashboard */}
      {view === 'dashboard' && (
        <div className="fixed inset-0 z-[100] bg-slate-900 overflow-y-auto">
          {user ? (
            <div className="pt-16 min-h-full">
              <Dashboard 
                user={user} 
                progress={progress} 
                onLogout={() => { setUser(null); localStorage.removeItem('codingcampuz_user'); setView('tutorial'); }}
                onResume={(item) => { 
                  setActiveTopic(item.topic); 
                  setActiveLesson(item);
                  setExpandedCategory(item.topic);
                  setView('tutorial'); 
                }}
              />
            </div>
          ) : (
            <Auth onLogin={(u) => { setUser(u); setView('dashboard'); }} />
          )}
        </div>
      )}

      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}
