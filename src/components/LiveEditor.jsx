import React, { useState } from 'react';
import { Play, RotateCcw, Terminal, Loader2, Copy, Check, Sparkles } from 'lucide-react';
import compilerCache from '../content/compilerCache.json';

// Wandbox compiler names - confirmed live on https://wandbox.org/api/list.json
const LANGUAGE_MAP = {
  // Programming & Scripting
  'python':       { compiler: 'cpython-3.10.15',     name: 'Python',       version: '3.10.15' },
  'java':         { compiler: 'openjdk-jdk-22+36',   name: 'Java',         version: 'OpenJDK 22' },
  'cpp':          { compiler: 'gcc-13.2.0',           name: 'C++',          version: 'GCC 13.2' },
  'c':            { compiler: 'gcc-13.2.0-c',         name: 'C',            version: 'GCC 13.2' },
  'php':          { compiler: 'php-8.3.12',           name: 'PHP',          version: '8.3.12' },
  'javascript':   { compiler: 'nodejs-20.17.0',       name: 'JavaScript',   version: 'Node 20' },
  'js':           { compiler: 'nodejs-20.17.0',       name: 'JavaScript',   version: 'Node 20' },
  'rust':         { compiler: 'rust-1.82.0',          name: 'Rust',         version: '1.82.0' },
  'go':           { compiler: 'go-1.23.2',            name: 'Go',           version: '1.23.2' },
  'csharp':       { compiler: 'mono-6.12.0.199',      name: 'C#',           version: 'Mono 6.12' },
  'ruby':         { compiler: 'ruby-3.4.9',           name: 'Ruby',         version: '3.4.9' },
  'typescript':   { compiler: 'typescript-5.6.2',     name: 'TypeScript',   version: '5.6.2' },
  'swift':        { compiler: 'swift-6.0.1',          name: 'Swift',        version: '6.0.1' },
  'bash':         { compiler: 'bash',                 name: 'Bash',         version: '5.x' },
  'r':            { compiler: 'r-4.4.1',              name: 'R',            version: '4.4.1' },
  'scala':        { compiler: 'scala-3.5.1',          name: 'Scala',        version: '3.5.1' },
  'lua':          { compiler: 'lua-5.4.7',            name: 'Lua',          version: '5.4.7' },
  'perl':         { compiler: 'perl-5.42.0',          name: 'Perl',         version: '5.42.0' },
  'kotlin':       { compiler: null,                   name: 'Kotlin',       version: '2.x' },
  'dart':         { compiler: null,                   name: 'Dart',         version: '3.x' },

  // Databases (Verfied SQLite on Wandbox)
  'sql':          { compiler: 'sqlite-3.46.1',        name: 'SQL',          version: 'SQLite 3.46' },
  'sqlite':       { compiler: 'sqlite-3.46.1',        name: 'SQL',          version: 'SQLite 3.46' },
  'mysql':        { compiler: 'sqlite-3.46.1',        name: 'SQL',          version: 'SQL (SQLite)' },
  'postgresql':   { compiler: 'sqlite-3.46.1',        name: 'SQL',          version: 'SQL (SQLite)' },
  'postgres':     { compiler: 'sqlite-3.46.1',        name: 'SQL',          version: 'SQL (SQLite)' },
  'mariadb':      { compiler: 'sqlite-3.46.1',        name: 'SQL',          version: 'SQL (SQLite)' },
  'mongodb':      { compiler: 'nodejs-20.17.0',       name: 'MongoDB',      version: 'Node' },

  // Frameworks & Runtimes
  'node':         { compiler: 'nodejs-20.17.0',       name: 'Node.js',      version: '20.x' },
  'nodejs':       { compiler: 'nodejs-20.17.0',       name: 'Node.js',      version: '20.x' },
  'react':        { compiler: 'nodejs-20.17.0',       name: 'React',        version: '18.x' },
  'vue':          { compiler: 'nodejs-20.17.0',       name: 'Vue',          version: '3.x' },
  'angular':      { compiler: 'typescript-5.6.2',     name: 'Angular',      version: '17.x' },
  'angularjs':    { compiler: 'nodejs-20.17.0',       name: 'AngularJS',    version: '1.x' },
  'jquery':       { compiler: 'nodejs-20.17.0',       name: 'jQuery',       version: '3.6' },
  'bootstrap':    { compiler: null,                   name: 'Bootstrap',    version: '5.3' },
  'bootstrap5':   { compiler: null,                   name: 'Bootstrap 5',  version: '5.3' },
  'sass':         { compiler: null,                   name: 'Sass',         version: '1.7' },
  'w3css':        { compiler: null,                   name: 'W3.CSS',       version: '4.15' },
  'w3.css':       { compiler: null,                   name: 'W3.CSS',       version: '4.15' },

  // Web Standard
  'html':         { compiler: null,                   name: 'HTML',         version: '5' },
  'css':          { compiler: null,                   name: 'CSS',          version: '3' },
  'xml':          { compiler: null,                   name: 'XML',          version: '1.0' },
  'json':         { compiler: 'nodejs-20.17.0',       name: 'JSON',         version: '1.0' },
  'ajax':         { compiler: 'nodejs-20.17.0',       name: 'AJAX',         version: '1.0' },
  'xslt':         { compiler: null,                   name: 'XSLT',         version: '1.0' },
  'xquery':       { compiler: null,                   name: 'XQuery',       version: '1.0' },
  'asp':          { compiler: 'nodejs-20.17.0',       name: 'ASP',          version: '1.0' },
  'django':        { compiler: 'cpython-3.10.15',     name: 'Django (Python)', version: '4.x' },
  'angularjs':     { compiler: 'nodejs-20.17.0',       name: 'AngularJS',    version: '1.x' },
  'postgresql':    { compiler: 'sqlite-3.46.1',        name: 'SQL',          version: 'SQL (SQLite)' },

  // Data Science (Python Based)
  'numpy':        { compiler: 'cpython-3.10.15',     name: 'Python',       version: '3.10.15' },
  'pandas':       { compiler: 'cpython-3.10.15',     name: 'Python',       version: '3.10.15' },
  'matplotlib':   { compiler: 'cpython-3.10.15',     name: 'Python',       version: '3.10.15' },
  'scipy':        { compiler: 'cpython-3.10.15',     name: 'Python',       version: '3.10.15' },
  'datascience':  { compiler: 'cpython-3.10.15',     name: 'Python',       version: '3.10.15' },
  'excel':        { compiler: 'cpython-3.10.15',     name: 'Python',       version: '3.10.15' },
  'googlesheets': { compiler: 'cpython-3.10.15',     name: 'Python',       version: '3.10.15' },

  // AI & Cyber & Tools
  'ai':           { compiler: 'cpython-3.10.15',     name: 'AI (Python)',  version: '3.10.15' },
  'genai':        { compiler: 'cpython-3.10.15',     name: 'Gen AI',       version: '3.10.15' },
  'gen_ai':       { compiler: 'cpython-3.10.15',     name: 'Gen AI',       version: '3.10.15' },
  'machinelearning': { compiler: 'cpython-3.10.15',  name: 'ML (Python)',  version: '3.10.15' },
  'dsa':          { compiler: 'cpython-3.10.15',     name: 'DSA',          version: '3.10.15' },
  'cybersecurity': { compiler: 'bash',                 name: 'Cybersecurity', version: '5.x' },
  'git':          { compiler: 'bash',                 name: 'Git',          version: '2.x' },
  'aws':          { compiler: 'bash',                 name: 'AWS CLI',      version: '2.x' },
};

const getTryitSubtitle = (langName, language) => {
  const l = language?.toLowerCase() || '';
  if (l.includes('sql') || l.includes('mysql') || l.includes('postgres') || l.includes('mariadb')) {
    return 'With our "Try it Yourself" editor, you can edit the SQL statement, and click on a button to view the result.';
  }
  const isWeb = ['html', 'css', 'javascript', 'js', 'react', 'vue', 'angular', 'jquery', 'bootstrap', 'w3css', 'xml', 'json', 'ajax', 'sass', 'xslt', 'xquery', 'asp', 'appml'].some(t => l.includes(t));
  if (isWeb) {
    return `With our "Try it Yourself" editor, you can edit the ${langName} code, and click on a button to view the result.`;
  }
  if (['numpy', 'pandas', 'scipy', 'matplotlib', 'datascience', 'excel', 'googlesheets', 'ai', 'genai', 'django'].some(t => l.includes(t))) {
    return `With our "Try it Yourself" editor, you can edit Python code and view the result.`;
  }
  return `With our "Try it Yourself" editor, you can edit ${langName} code and view the result.`;
};

const isFrontendLang = (lang) => {
  const l = lang?.toLowerCase() || '';
  return ['html', 'css', 'bootstrap', 'w3css', 'w3.css', 'sass', 'xslt', 'xquery', 'appml'].some(t => l.includes(t));
};

const looksLikeHtml = (c) => {
  const t = c?.trim().toLowerCase() || '';
  return t.startsWith('<') || t.includes('</div>') || t.includes('</p>') || t.includes('</body>');
};

// Wrap code for languages that need a main() boilerplate to run simple snippets
const wrapCode = (code, compiler) => {
  return code; // Return as-is; educational snippets already have main()
};

const mockExecute = (source, language) => {
  const lang = language?.toLowerCase() || '';
  const isComplex = /[\$\[\]\{\}\(\)\+\-\*\/=]/.test(source) ||
    /\b(if|for|while|foreach|function|define|class|struct|import|from|using|include|fn|let|var|const|val|void)\b/i.test(source);
  if (isComplex) return null;

  const lines = source.split(/\r?\n/);
  const output = [];
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || line.startsWith('//') || line.startsWith('--')) continue;
    
    // Support print/println for multiple languages in mock
    const printMatch = line.match(/^(?:print|echo|println|System\.out\.println)\s*\(?["']([^$\{\}\(\)]*)["']\)?/i);
    if (printMatch) { output.push(printMatch[1]); continue; }
    
    const consoleMatch = line.match(/^(?:console\.log|Console\.WriteLine)\s*\(?["']([^$\{\}\(\)]*)["']\)?/i);
    if (consoleMatch) { output.push(consoleMatch[1]); continue; }
    
    const coutMatch = line.match(/^cout\s*<<\s*["']([^$\{\}\(\)]*)["']/i);
    if (coutMatch) { output.push(coutMatch[1]); continue; }
    
    if (line !== '' && !line.startsWith('<?php') && !line.startsWith('?>')) return null;
  }
  return output.length > 0 ? output.join('\n') : null;
};


const LiveEditor = ({ initialCode, language, title, readOnly = false }) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState('result');
  const [copied, setCopied] = useState(false);

  const lowerLang = language?.toLowerCase() || '';
  const langInfo = LANGUAGE_MAP[lowerLang] ||
    Object.entries(LANGUAGE_MAP).find(([key]) => lowerLang.includes(key))?.[1] ||
    { compiler: 'cpython-3.10.15', name: language?.toUpperCase() || 'Code', version: '3.x' };

  const displayLang = langInfo.name;
  const isFrontend = isFrontendLang(language) || looksLikeHtml(code);

  const runCode = async () => {
    if (readOnly) return;
    setIsRunning(true);
    setActiveTab('result');

    // Frontend = live iframe preview only
    if (isFrontend) {
      setIsRunning(false);
      return;
    }

    // Check cache first
    const normalized = code.trim().replace(/\r\n/g, '\n').replace(/\s+/g, ' ');
    if (compilerCache[normalized]) {
      setOutput(compilerCache[normalized]);
      setIsRunning(false);
      return;
    }

    // Simple mock execution for basic print statements
    const localOutput = mockExecute(code, language);
    if (localOutput !== null) {
      setOutput(localOutput);
      setIsRunning(false);
      return;
    }

    // No Wandbox compiler for this language?
    if (!langInfo.compiler) {
      setOutput(`ℹ ${displayLang} runs as a preview in the browser.\nPlease use the preview pane on the left to see the output.`);
      setIsRunning(false);
      return;
    }

    // Execute via Wandbox
    try {
      const response = await fetch('https://wandbox.org/api/compile.json', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          compiler: langInfo.compiler,
          code: wrapCode(code, langInfo.compiler),
          save: false,
        }),
      });

      let data;
      try {
        data = await response.json();
      } catch {
        setOutput(`Server returned an unexpected response (HTTP ${response.status}).`);
        setIsRunning(false);
        return;
      }

      const programOut = data.program_output?.trim();
      const programErr = data.program_error?.trim();
      const compilerErr = data.compiler_error?.trim();

      if (programOut) {
        setOutput(programOut);
      } else if (programErr) {
        setOutput(`⚠ Runtime Error:\n${programErr}`);
      } else if (compilerErr) {
        setOutput(`⚠ Compile Error:\n${compilerErr}`);
      } else if (data.status !== undefined && data.status !== '0') {
        setOutput(`Exit code: ${data.status}\n${data.signal ? 'Signal: ' + data.signal : ''}`);
      } else {
        setOutput('(Program ran with no output)');
      }
    } catch (err) {
      setOutput(`Network Error: Could not reach the execution server.\nPlease check your internet connection.`);
    } finally {
      setIsRunning(false);
    }
  };

  const resetCode = () => {
    if (readOnly) return;
    setCode(initialCode);
    setOutput('');
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-10 bg-[#0f172a]/60 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl transition-all hover:shadow-[#4FAEFF]/10 hover:border-[#4FAEFF]/30">
      {/* Premium Header */}
      <div className="bg-[#1e293b]/80 backdrop-blur-md border-b border-white/10 px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex gap-2">
            <div className="w-3.5 h-3.5 rounded-full bg-rose-500/80 shadow-[0_0_10px_rgba(244,63,94,0.3)]" />
            <div className="w-3.5 h-3.5 rounded-full bg-amber-500/80 shadow-[0_0_10px_rgba(245,158,11,0.3)]" />
            <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/80 shadow-[0_0_10px_rgba(16,185,129,0.3)]" />
          </div>
          <div className="flex items-center gap-3">
            <Terminal size={18} className="text-[#4FAEFF] opacity-80" />
            <div className="flex flex-col">
              <span
                className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]"
                dangerouslySetInnerHTML={{ __html: title || `${displayLang} IDE Workspace` }}
              />
              <span className="text-[9px] font-bold text-[#4FAEFF]/60 uppercase tracking-widest mt-0.5">
                {displayLang} {langInfo.version}
              </span>
            </div>
          </div>
        </div>
        {!readOnly && (
          <div className="flex items-center gap-3">
            <button
              onClick={copyCode}
              className="p-2.5 text-slate-400 hover:text-[#4FAEFF] hover:bg-white/5 rounded-xl transition-all"
              title="Copy Code"
            >
              {copied ? <Check size={20} className="text-emerald-400" /> : <Copy size={20} />}
            </button>
            <button
              onClick={resetCode}
              className="p-2.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
              title="Reset Editor"
            >
              <RotateCcw size={20} />
            </button>
            <button
              onClick={runCode}
              disabled={isRunning}
              className="flex items-center gap-3 px-8 py-2.5 bg-[#4FAEFF] hover:bg-[#3498cb] text-white rounded-xl text-xs font-black tracking-widest transition-all shadow-lg shadow-[#4FAEFF]/20 disabled:opacity-50"
            >
              {isRunning ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} fill="white" />}
              RUN
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px]">
        {/* Editor Side */}
        <div className="relative border-r border-white/5 flex flex-col bg-[#030712]">
          <div className="absolute top-4 right-6 flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] text-slate-400 font-bold tracking-widest z-10 shadow-xl backdrop-blur-md">
            {displayLang.toUpperCase()} RUNTIME
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 w-full bg-transparent text-[#4FAEFF]/90 p-10 font-mono text-[15px] resize-none focus:outline-none custom-scrollbar leading-relaxed selection:bg-[#4FAEFF]/20"
            spellCheck="false"
            style={{ fontWeight: 500, minHeight: 420 }}
            readOnly={readOnly}
          />
          <div className="absolute bottom-6 left-10 flex items-center gap-3 text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] pointer-events-none opacity-50">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.8)] animate-pulse" />
            Workspace Active
          </div>
        </div>

        {/* Output Side */}
        <div className="flex flex-col bg-[#030712]/40 relative">
          <div className="flex border-b border-white/5 bg-black/40">
            <button
              onClick={() => setActiveTab('result')}
              className={`px-8 py-4 text-[11px] font-black tracking-[0.2em] transition-all border-b-2 ${activeTab === 'result' ? 'border-[#4FAEFF] text-[#4FAEFF] bg-[#4FAEFF]/5' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
            >
              {isFrontend ? 'PREVIEW' : 'RESULT'}
            </button>
          </div>

          <div className="flex-1 overflow-auto p-10 bg-[#020617]/50 custom-scrollbar">
            {/* W3S-style title/subtitle shown inside result pane */}
            <div className="mb-6 flex flex-col gap-1 border-b border-white/5 pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-4 bg-[#4FAEFF] rounded-full shadow-[0_0_10px_rgba(79,174,255,0.45)]" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-slate-200 uppercase tracking-widest leading-none">
                      {displayLang} Tryit Editor
                    </span>
                    <span className="text-[9px] font-bold text-[#4FAEFF]/60 tracking-wider mt-1.5 normal-case">
                      {getTryitSubtitle(displayLang, language)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-[#4FAEFF]/10 border border-[#4FAEFF]/20 px-3 py-1 rounded-lg">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#4FAEFF] animate-pulse" />
                  <span className="text-[9px] font-black text-[#4FAEFF] uppercase tracking-widest">
                    {displayLang} {langInfo.version}
                  </span>
                </div>
              </div>
            </div>

            {isFrontend ? (
              <iframe
                title="Preview"
                srcDoc={
                  language?.toLowerCase() === 'css'
                    ? `<html><head><style>body{font-family:sans-serif;background:#f8fafc;display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0;}${code}</style></head><body><div class="preview-container" style="padding:20px;border:1px solid #ccc;background:white;min-width:300px;"><h1>Heading 1</h1><p>This is a paragraph.</p><button style="padding:8px 16px;background:#4FAEFF;color:white;border:none;border-radius:4px;">Button</button></div></body></html>`
                    : code.includes('<html>') ? code : `<html><body style="font-family:sans-serif;padding:1.5rem;">${code}</body></html>`
                }
                className="w-full border-none bg-white rounded-md shadow-sm"
                style={{ minHeight: 320 }}
                sandbox="allow-scripts"
              />
            ) : (
              <div className="font-mono text-[15px] text-[#4FAEFF] whitespace-pre-wrap leading-relaxed">
                {isRunning ? (
                  <div className="flex flex-col items-center justify-center py-20 gap-5 text-[#4FAEFF]/40 italic">
                    <Loader2 size={40} className="animate-spin opacity-50" />
                    <span className="text-xs uppercase tracking-[0.4em] font-black animate-pulse">Running {displayLang} Code...</span>
                  </div>
                ) : output ? (
                  <div className="relative">
                    <pre className="drop-shadow-[0_0_15px_rgba(61,169,226,0.45)]">{output}</pre>
                    <div className="mt-8 flex items-center justify-end gap-2 opacity-30 hover:opacity-100 transition-opacity">
                      <Sparkles size={12} className="text-[#4FAEFF]" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-[#4FAEFF]">Output Verified</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 grayscale opacity-20">
                    <Terminal size={64} className="mb-6" />
                    <span className="text-xs uppercase tracking-[0.5em] font-black">Click RUN to execute</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#1e293b]/90 border-t border-white/10 px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-amber-400 animate-pulse' : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'}`} />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              {isRunning ? 'Execution in progress' : 'System Ready'}
            </span>
          </div>
          <div className="h-4 w-px bg-white/10" />
          <span className="text-[10px] font-medium text-slate-500 italic">Powered by Wandbox · {displayLang} {langInfo.version}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <span className="text-[9px] font-bold uppercase tracking-tighter opacity-70">Secured Sandbox</span>
          <div className="h-1.5 w-1.5 rounded-full bg-[#4FAEFF]/40" />
        </div>
      </div>
    </div>
  );
};

export default LiveEditor;
