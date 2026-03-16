/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { 
  LayoutDashboard, 
  BookOpen, 
  Network, 
  BarChart3, 
  User, 
  Settings, 
  Search, 
  Plus, 
  Filter, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  ChevronLeft,
  ChevronUp,
  Sparkles,
  Trophy, 
  AlertCircle,
  Menu,
  X,
  Zap,
  Cpu,
  Calendar,
  Layers,
  FileText,
  Target,
  MessageSquare,
  Bot,
  Share2,
  Bookmark,
  Play,
  Trash2,
  Home,
  Compass,
  BookMarked,
  Activity,
  Wand2,
  Loader2,
  Mic,
  PenTool,
  Headphones,
  PlayCircle,
  SkipBack,
  SkipForward,
  Globe,
  Video,
  Music,
  History,
  Eye,
  ExternalLink,
  Check,
  Download,
  RefreshCw,
  Copy,
  Users,
  ShieldCheck,
  Save,
  Edit2,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis
} from 'recharts';
import * as d3 from 'd3';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { GoogleGenAI, Type } from '@google/genai';

import { Role, KnowledgePoint, Subject, Question, DailyContent, LearningRecord } from './types';
import { mockKnowledgePoints, mockSubjects, mockQuestions, mockDailyContents, mockLearningRecords } from './mockData';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const TeacherTaskView = () => {
  const [tasks, setTasks] = useState([
    { id: 't1', title: '今日申论热点学习', date: '2024-03-16', assignedTo: '2024届行测1班', status: '进行中', progress: 65 },
    { id: 't2', title: '图形推理专项突破', date: '2024-03-15', assignedTo: '2024届行测2班', status: '已结束', progress: 100 },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedContent, setSelectedContent] = useState<string>('');
  const [selectedClass, setSelectedClass] = useState<string>('');

  const handleAssign = () => {
    if (!selectedContent || !selectedClass) return;
    const content = mockDailyContents.find(c => c.id === selectedContent);
    const newTask = {
      id: `t${tasks.length + 1}`,
      title: content?.title || '新任务',
      date: new Date().toISOString().split('T')[0],
      assignedTo: selectedClass,
      status: '进行中',
      progress: 0
    };
    setTasks([newTask, ...tasks]);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h3 className="text-lg font-black text-slate-900">班级任务管理</h3>
          <p className="text-xs text-slate-500">老师可为所属校区班级布置每日学习任务</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
        >
          <Plus className="w-4 h-4" /> 布置新任务
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map(task => (
          <div key={task.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className={cn(
                "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                task.status === '进行中' ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500"
              )}>
                {task.status}
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{task.date}</span>
            </div>
            <h4 className="text-base font-black text-slate-900 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">{task.title}</h4>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-6">
              <Users className="w-4 h-4" />
              <span>指派给：{task.assignedTo}</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <span>完成进度</span>
                <span>{task.progress}%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-600 transition-all duration-500" 
                  style={{ width: `${task.progress}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl"
          >
            <div className="p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-slate-900 tracking-tight">布置每日学习任务</h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">选择学习内容</label>
                  <select 
                    value={selectedContent}
                    onChange={(e) => setSelectedContent(e.target.value)}
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value="">请选择内容...</option>
                    {mockDailyContents.map(c => (
                      <option key={c.id} value={c.id}>{c.title}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">指派班级</label>
                  <select 
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value="">请选择班级...</option>
                    <option value="2024届行测1班">2024届行测1班</option>
                    <option value="2024届行测2班">2024届行测2班</option>
                    <option value="2024届申论专项班">2024届申论专项班</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all"
                >
                  取消
                </button>
                <button 
                  onClick={handleAssign}
                  className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all"
                >
                  确认布置
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('daily');
  const [isNewContentModalOpen, setIsNewContentModalOpen] = useState(false);
  const [subjects, setSubjects] = useState<Subject[]>(mockSubjects);
  const [knowledgePoints, setKnowledgePoints] = useState<KnowledgePoint[]>(mockKnowledgePoints);
  const [newContent, setNewContent] = useState({
    title: '',
    content: '',
    type: '公考时政每日学',
    subject: '行测',
    displayFormats: { text: true, audio: false, video: false }
  });

  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
            <Zap className="w-8 h-8 fill-indigo-600" />
            <span>智学管理端</span>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'daily', label: '每日公考时政', icon: Calendar },
            { id: 'topic', label: '公考专题体系', icon: Layers },
            { id: 'kg', label: '公考知识图谱', icon: Network },
            { id: 'tasks', label: '任务分配', icon: ShieldCheck },
            { id: 'stats', label: '学习数据看板', icon: BarChart3 },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                activeTab === item.id 
                  ? "bg-indigo-50 text-indigo-600 font-medium shadow-sm" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 px-4 py-3 text-slate-500">
            <Settings className="w-5 h-5" />
            <span>系统设置</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-end mb-8 border-b border-slate-100 pb-6">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              {activeTab === 'daily' && '每日公考时政工厂'}
              {activeTab === 'topic' && '公考专题体系建设'}
              {activeTab === 'kg' && '公考知识图谱架构'}
              {activeTab === 'tasks' && '班级学习任务指派'}
              {activeTab === 'stats' && '全站学习数据看板'}
            </h1>
            
            {/* Stats under Title */}
            <div className="flex items-center gap-6 mt-4">
              {[
                { label: '已发布内容', count: 1248, color: 'text-emerald-600' },
                { label: '待审核任务', count: 15, color: 'text-amber-600' },
                { label: '今日新增', count: 42, color: 'text-indigo-600' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{item.label}</span>
                  <span className={cn("text-lg font-black", item.color)}>{item.count}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input 
                type="text" 
                placeholder="搜索全局资源..." 
                className="pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all w-64 shadow-sm"
              />
            </div>
            <button 
              onClick={() => setIsNewContentModalOpen(true)}
              className="bg-slate-900 text-white px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-black transition-all shadow-lg shadow-slate-200 font-bold text-sm active:scale-95"
            >
              <Plus className="w-4 h-4" />
              新建资源
            </button>
          </div>
        </header>

        {/* Dynamic Content Based on Tab */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'daily' && <DailyAdminView />}
            {activeTab === 'kg' && <KGAdminView nodes={knowledgePoints} setNodes={setKnowledgePoints} />}
            {activeTab === 'tasks' && <TeacherTaskView />}
            {activeTab === 'stats' && <StatsAdminView />}
            {activeTab === 'topic' && <TopicAdminView subjects={subjects} setSubjects={setSubjects} knowledgePoints={knowledgePoints} setKnowledgePoints={setKnowledgePoints} />}
          </motion.div>
        </AnimatePresence>

        {/* New Content Modal */}
        <AnimatePresence>
          {isNewContentModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden"
              >
                <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="text-xl font-bold">新建学习内容</h3>
                  <button onClick={() => setIsNewContentModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <div className="p-8 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">内容类型</label>
                      <select 
                        value={newContent.type}
                        onChange={(e) => setNewContent({ ...newContent, type: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none"
                      >
                        <option>公考时政每日学</option>
                        <option>公考学科建设</option>
                        <option>公考专题进阶</option>
                        <option>公考面试经验</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">所属学科</label>
                      <select 
                        value={newContent.subject}
                        onChange={(e) => setNewContent({ ...newContent, subject: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none"
                      >
                        <option>行测</option>
                        <option>申论</option>
                        <option>面试</option>
                        <option>公共基础知识</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">内容标题</label>
                    <input 
                      type="text" 
                      value={newContent.title}
                      onChange={(e) => setNewContent({ ...newContent, title: e.target.value })}
                      placeholder="输入标题..." 
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">详细内容</label>
                    <textarea 
                      rows={4} 
                      value={newContent.content}
                      onChange={(e) => setNewContent({ ...newContent, content: e.target.value })}
                      placeholder="输入正文内容..." 
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none resize-none" 
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-700">展示形式</label>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl flex items-center gap-2 opacity-60">
                        <FileText className="w-4 h-4 text-indigo-600" />
                        <span className="text-xs font-bold text-indigo-600">图文</span>
                      </div>
                      <button 
                        onClick={() => setNewContent({ ...newContent, displayFormats: { ...newContent.displayFormats, audio: !newContent.displayFormats.audio } })}
                        className={cn(
                          "p-3 rounded-xl border transition-all flex items-center gap-2",
                          newContent.displayFormats.audio ? "bg-indigo-50 border-indigo-200 text-indigo-600" : "bg-slate-50 border-slate-200 text-slate-400"
                        )}
                      >
                        <Music className="w-4 h-4" />
                        <span className="text-xs font-bold">音频</span>
                      </button>
                      <button 
                        onClick={() => setNewContent({ ...newContent, displayFormats: { ...newContent.displayFormats, video: !newContent.displayFormats.video } })}
                        className={cn(
                          "p-3 rounded-xl border transition-all flex items-center gap-2",
                          newContent.displayFormats.video ? "bg-indigo-50 border-indigo-200 text-indigo-600" : "bg-slate-50 border-slate-200 text-slate-400"
                        )}
                      >
                        <Video className="w-4 h-4" />
                        <span className="text-xs font-bold">视频</span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-8 bg-slate-50 flex justify-end gap-4">
                  <button onClick={() => setIsNewContentModalOpen(false)} className="px-6 py-2 text-slate-600 font-bold">取消</button>
                  <button 
                    onClick={() => {
                      setIsNewContentModalOpen(false);
                      setNewContent({ title: '', content: '', type: '公考时政每日学', subject: '行测', displayFormats: { text: true, audio: false, video: false } });
                      alert('内容已发布');
                    }}
                    className="px-8 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors"
                  >
                    发布内容
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

const DailyAdminView = () => {
  const [category, setCategory] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [selectedContent, setSelectedContent] = useState<DailyContent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isQuestionPickerOpen, setIsQuestionPickerOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  // Scraper Integrated State
  const [isScraping, setIsScraping] = useState(false);
  const [scrapeStep, setScrapeStep] = useState(0);
  const [isSourceSettingsOpen, setIsSourceSettingsOpen] = useState(false);
  const [sources, setSources] = useState([
    { name: '人民网', enabled: true },
    { name: '新华网', enabled: true },
    { name: '央视新闻', enabled: true },
    { name: '学习强国', enabled: true },
  ]);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    alert('内容已保存');
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsPublishing(false);
    alert('内容已发布');
  };

  const handleUpdateSelectedContent = (field: string, value: any) => {
    if (!selectedContent) return;
    setSelectedContent({ ...selectedContent, [field]: value });
  };

  const handleUpdateFormat = (format: 'audio' | 'video') => {
    if (!selectedContent) return;
    setSelectedContent({ 
      ...selectedContent, 
      displayFormats: { 
        ...selectedContent.displayFormats, 
        [format]: !selectedContent.displayFormats?.[format] 
      } 
    });
  };

  const handleScrape = async () => {
    setIsScraping(true);
    setScrapeStep(1);
    
    try {
      setTimeout(() => setScrapeStep(2), 1000);
      setTimeout(() => setScrapeStep(3), 2000);

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = "请搜寻并总结今日前3条重要的公务员考试相关的时政新闻（如国家大政方针、重要会议、社会热点）。要求专业度高，内容丰富。对于每条新闻，请提供：标题、来源、全文内容（不少于800字）、专业摘要、3个核心要素、5个关键知识点、政策背景分析、专家解读建议，以及考频（常考、必考、偶尔考）、难度（1-5），以及3道配套公考练习题（1道精选例题，1道举一反三题，1道模拟演练题）。";

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                source: { type: Type.STRING },
                content: { type: Type.STRING },
                summary: { type: Type.STRING },
                coreElements: { type: Type.ARRAY, items: { type: Type.STRING } },
                knowledgePoints: { type: Type.ARRAY, items: { type: Type.STRING } },
                policyBackground: { type: Type.STRING },
                expertInterpretation: { type: Type.STRING },
                frequency: { type: Type.STRING, description: "常考, 必考, 偶尔考" },
                difficulty: { type: Type.NUMBER, description: "1-5" },
                exampleQuestions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      type: { type: Type.STRING },
                      content: { type: Type.STRING },
                      options: { type: Type.ARRAY, items: { type: Type.STRING } },
                      answer: { type: Type.STRING },
                      explanation: { type: Type.STRING }
                    }
                  }
                },
                analogyQuestions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      type: { type: Type.STRING },
                      content: { type: Type.STRING },
                      options: { type: Type.ARRAY, items: { type: Type.STRING } },
                      answer: { type: Type.STRING },
                      explanation: { type: Type.STRING }
                    }
                  }
                },
                mockQuestions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      type: { type: Type.STRING },
                      content: { type: Type.STRING },
                      options: { type: Type.ARRAY, items: { type: Type.STRING } },
                      answer: { type: Type.STRING },
                      explanation: { type: Type.STRING }
                    }
                  }
                }
              }
            }
          }
        }
      });
      
      const results = JSON.parse(response.text);
      const newItems = results.map((data: any) => ({
        id: Math.random().toString(36).substr(2, 9),
        title: data.title,
        source: data.source,
        content: data.content,
        summary: data.summary,
        date: new Date().toISOString().split('T')[0],
        status: 'draft',
        category: 'daily',
        type: 'current_affairs',
        matchedQuestions: [], 
        exampleQuestions: [], // In a real app, we'd save these to the question bank and use IDs
        analogyQuestions: [],
        mockQuestions: [],
        frequency: data.frequency || '常考',
        difficulty: data.difficulty || 3,
        coreElements: data.coreElements,
        expertInterpretation: data.expertInterpretation,
        displayFormats: { text: true, audio: false, video: false }
      }));
      
      if (newItems.length > 0) {
        setSelectedContent(newItems[0]);
        setIsEditing(true);
      }

      setScrapeStep(4);
    } catch (error) {
      console.error(error);
      alert("抓取失败，请重试");
      setScrapeStep(0);
    } finally {
      setIsScraping(false);
    }
  };

  const filteredContents = mockDailyContents.filter(c => c.category === category);

  return (
    <div className="space-y-8">
      {/* AI Content Factory Bar */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-6 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-100">
            <Wand2 className="w-7 h-7 text-white" />
          </div>
          <div>
            <h4 className="text-xl font-black text-slate-900 tracking-tight">AI 内容工厂</h4>
            <p className="text-sm text-slate-500">自动抓取全网热点，智能生成专业学习素材</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSourceSettingsOpen(true)}
            className="px-6 py-3 bg-slate-50 text-slate-600 rounded-2xl text-sm font-bold hover:bg-slate-100 transition-all flex items-center gap-2"
          >
            <Settings className="w-4 h-4" /> 抓取来源设置
          </button>
          <button 
            onClick={handleScrape}
            disabled={isScraping}
            className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center gap-2 active:scale-95 disabled:opacity-50"
          >
            {isScraping ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
            获取今日新闻
          </button>
        </div>
      </div>

      {isScraping && (
        <div className="bg-white p-8 rounded-[2.5rem] border border-indigo-100 shadow-xl shadow-indigo-50 space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Loader2 className="w-5 h-5 text-indigo-600 animate-spin" />
              <span className="font-bold text-slate-900">
                {scrapeStep === 1 ? '正在连接新闻源...' : scrapeStep === 2 ? '正在提取核心要素...' : '正在生成专家解读与题库...'}
              </span>
            </div>
            <span className="text-indigo-600 font-black">{Math.round((scrapeStep / 3) * 100)}%</span>
          </div>
          <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(scrapeStep / 3) * 100}%` }}
              className="h-full bg-indigo-600 rounded-full"
            />
          </div>
        </div>
      )}

      {/* Source Settings Modal */}
      <AnimatePresence>
        {isSourceSettingsOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold">抓取来源设置</h3>
                <button onClick={() => setIsSourceSettingsOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-8 space-y-4">
                {sources.map((source, idx) => (
                  <div key={source.name} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="font-bold text-slate-700">{source.name}</span>
                    <button 
                      onClick={() => {
                        const newSources = [...sources];
                        newSources[idx].enabled = !newSources[idx].enabled;
                        setSources(newSources);
                      }}
                      className={cn(
                        "w-12 h-6 rounded-full transition-all relative",
                        source.enabled ? "bg-indigo-600" : "bg-slate-300"
                      )}
                    >
                      <div className={cn(
                        "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                        source.enabled ? "left-7" : "left-1"
                      )} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="p-8 bg-slate-50 flex justify-end">
                <button onClick={() => setIsSourceSettingsOpen(false)} className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100">保存设置</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Timeline Header */}
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
            <Calendar className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">学习内容时间轴</h3>
            <p className="text-sm text-slate-500">按天、周、月汇总的学习资源概览</p>
          </div>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-2xl">
          {['daily', 'weekly', 'monthly'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat as any)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
                category === cat ? "bg-white text-indigo-600 shadow-md" : "text-slate-500 hover:text-slate-700"
              )}
            >
              {cat === 'daily' ? '每日学习' : cat === 'weekly' ? '按周汇总' : '按月提炼'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Content List */}
        <div className="lg:col-span-4 space-y-4">
          {filteredContents.map((content) => (
            <div 
              key={content.id}
              onClick={() => {
                setSelectedContent(content);
                setIsEditing(false);
              }}
              className={cn(
                "p-6 bg-white rounded-3xl border cursor-pointer transition-all hover:shadow-md",
                selectedContent?.id === content.id ? "border-indigo-600 shadow-lg ring-4 ring-indigo-50" : "border-slate-200"
              )}
            >
              <h4 className="font-bold text-slate-900 mb-2">{content.title}</h4>
              <p className="text-xs text-slate-500 line-clamp-2">{content.content}</p>
            </div>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence mode="wait">
            {selectedContent ? (
              <motion.div 
                key={selectedContent.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm sticky top-6"
              >
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center">
                      <Eye className="w-4 h-4 text-indigo-600" />
                    </div>
                    <h3 className="font-bold text-lg text-slate-900">内容详情</h3>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setIsEditing(!isEditing)}
                      className="px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-100 transition-all"
                    >
                      {isEditing ? '取消' : '编辑'}
                    </button>
                    <button onClick={() => setSelectedContent(null)} className="p-1.5 hover:bg-slate-100 rounded-full text-slate-400">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">考频</label>
                      {isEditing ? (
                        <select 
                          value={selectedContent.frequency || '常考'}
                          onChange={(e) => handleUpdateSelectedContent('frequency', e.target.value)}
                          className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
                        >
                          <option value="常考">常考</option>
                          <option value="必考">必考</option>
                          <option value="偶尔考">偶尔考</option>
                        </select>
                      ) : (
                        <div className="text-sm font-bold text-slate-700">{selectedContent.frequency || '常考'}</div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">难度 (1-5)</label>
                      {isEditing ? (
                        <input 
                          type="number" 
                          min="1"
                          max="5"
                          value={selectedContent.difficulty || 3}
                          onChange={(e) => handleUpdateSelectedContent('difficulty', parseInt(e.target.value))}
                          className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
                        />
                      ) : (
                        <div className="text-sm font-bold text-slate-700">{selectedContent.difficulty || 3}</div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">标题</label>
                    {isEditing ? (
                      <input 
                        type="text" 
                        value={selectedContent.title}
                        onChange={(e) => handleUpdateSelectedContent('title', e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
                      />
                    ) : (
                      <div className="font-bold text-slate-900 leading-snug">{selectedContent.title}</div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">内容</label>
                    {isEditing ? (
                      <textarea 
                        rows={12}
                        value={selectedContent.content}
                        onChange={(e) => handleUpdateSelectedContent('content', e.target.value)}
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none leading-relaxed"
                      />
                    ) : (
                      <div className="text-base text-slate-600 leading-relaxed max-h-[500px] overflow-y-auto custom-scrollbar pr-4">
                        {selectedContent.content}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">摘要提炼</label>
                    {isEditing ? (
                      <textarea 
                        rows={3}
                        value={selectedContent.summary}
                        onChange={(e) => handleUpdateSelectedContent('summary', e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
                      />
                    ) : (
                      <div className="text-sm text-slate-600 bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100/50 italic">
                        "{selectedContent.summary || '暂无摘要'}"
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">核心要素</label>
                    <div className="space-y-2">
                      {isEditing ? (
                        <textarea 
                          rows={4}
                          value={selectedContent.coreElements?.join('\n')}
                          onChange={(e) => handleUpdateSelectedContent('coreElements', e.target.value.split('\n'))}
                          placeholder="每行一个核心要素..."
                          className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
                        />
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {selectedContent.coreElements?.map((el, i) => (
                            <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium border border-slate-200">
                              {el}
                            </span>
                          )) || <span className="text-xs text-slate-400 italic">暂无核心要素</span>}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">专家解读</label>
                    {isEditing ? (
                      <textarea 
                        rows={3}
                        value={selectedContent.expertInterpretation}
                        onChange={(e) => handleUpdateSelectedContent('expertInterpretation', e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
                      />
                    ) : (
                      <div className="text-xs text-indigo-700 bg-indigo-50/30 p-4 rounded-2xl border border-indigo-100/30 leading-relaxed">
                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles className="w-3 h-3" />
                          <span className="font-bold uppercase tracking-tighter">Expert Insights</span>
                        </div>
                        {selectedContent.expertInterpretation || '暂无专家解读'}
                      </div>
                    )}
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 block">展示形式设置</label>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl flex flex-col items-center gap-2 opacity-60">
                        <FileText className="w-5 h-5 text-indigo-600" />
                        <span className="text-[10px] font-bold text-indigo-600">图文内容</span>
                      </div>
                      <button 
                        onClick={() => handleUpdateFormat('audio')}
                        className={cn(
                          "p-3 rounded-xl border transition-all flex flex-col items-center gap-2",
                          selectedContent.displayFormats?.audio ? "bg-indigo-50 border-indigo-200 text-indigo-600" : "bg-slate-50 border-slate-200 text-slate-400 hover:border-slate-300"
                        )}
                      >
                        <Music className="w-5 h-5" />
                        <span className="text-[10px] font-bold">音频讲解</span>
                      </button>
                      <button 
                        onClick={() => handleUpdateFormat('video')}
                        className={cn(
                          "p-3 rounded-xl border transition-all flex flex-col items-center gap-2",
                          selectedContent.displayFormats?.video ? "bg-indigo-50 border-indigo-200 text-indigo-600" : "bg-slate-50 border-slate-200 text-slate-400 hover:border-slate-300"
                        )}
                      >
                        <Video className="w-5 h-5" />
                        <span className="text-[10px] font-bold">视频教学</span>
                      </button>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">精选例题 ({(selectedContent.exampleQuestions || []).length})</label>
                      <button 
                        onClick={() => setIsQuestionPickerOpen(true)}
                        className="text-[10px] text-indigo-600 font-bold flex items-center gap-1 hover:underline"
                      >
                        <Plus className="w-3 h-3" /> 调整题目
                      </button>
                    </div>
                    <div className="space-y-3">
                      { (selectedContent.exampleQuestions || []).map(qId => {
                        const q = mockQuestions.find(mq => mq.id === qId);
                        return q ? (
                          <div key={qId} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs group relative">
                            <div className="font-bold text-slate-800 line-clamp-2 mb-1">{q.content}</div>
                            <div className="text-[10px] text-slate-400">难度: {q.difficulty} | 例题</div>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">举一反三 ({(selectedContent.analogyQuestions || []).length})</label>
                      <button 
                        onClick={() => setIsQuestionPickerOpen(true)}
                        className="text-[10px] text-indigo-600 font-bold flex items-center gap-1 hover:underline"
                      >
                        <Plus className="w-3 h-3" /> 调整题目
                      </button>
                    </div>
                    <div className="space-y-3">
                      { (selectedContent.analogyQuestions || []).map(qId => {
                        const q = mockQuestions.find(mq => mq.id === qId);
                        return q ? (
                          <div key={qId} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs group relative">
                            <div className="font-bold text-slate-800 line-clamp-2 mb-1">{q.content}</div>
                            <div className="text-[10px] text-slate-400">难度: {q.difficulty} | 举一反三</div>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">模拟演练 ({(selectedContent.mockQuestions || []).length})</label>
                      <button 
                        onClick={() => setIsQuestionPickerOpen(true)}
                        className="text-[10px] text-indigo-600 font-bold flex items-center gap-1 hover:underline"
                      >
                        <Plus className="w-3 h-3" /> 调整题目
                      </button>
                    </div>
                    <div className="space-y-3">
                      { (selectedContent.mockQuestions || []).map(qId => {
                        const q = mockQuestions.find(mq => mq.id === qId);
                        return q ? (
                          <div key={qId} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs group relative">
                            <div className="font-bold text-slate-800 line-clamp-2 mb-1">{q.content}</div>
                            <div className="text-[10px] text-slate-400">难度: {q.difficulty} | 模拟题</div>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>

                  <div className="pt-6">
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                      >
                        {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : '保存草稿'}
                      </button>
                      <button 
                        onClick={handlePublish}
                        disabled={isPublishing}
                        className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                      >
                        {isPublishing ? <Loader2 className="w-5 h-5 animate-spin" /> : '确认发布'}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-white p-12 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center space-y-8 min-h-[600px] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
                <div className="w-24 h-24 bg-indigo-50 rounded-[2.5rem] flex items-center justify-center relative">
                  <Wand2 className="w-12 h-12 text-indigo-600" />
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="absolute inset-0 bg-indigo-200 rounded-[2.5rem] -z-10"
                  />
                </div>
                <div className="max-w-md space-y-4">
                  <h3 className="text-3xl font-black text-slate-900 leading-tight">AI 内容工厂已就绪</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    请从左侧时间轴选择一条内容进行深度编辑，或使用上方的 AI 抓取工具一键生成今日热点。
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-left">
                    <div className="text-[10px] font-bold text-indigo-600 uppercase mb-1">今日待处理</div>
                    <div className="text-2xl font-black text-slate-900">12</div>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-left">
                    <div className="text-[10px] font-bold text-emerald-600 uppercase mb-1">已发布</div>
                    <div className="text-2xl font-black text-slate-900">42</div>
                  </div>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Question Picker Modal */}
      <AnimatePresence>
        {isQuestionPickerOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">调整匹配试题</h3>
                  <p className="text-sm text-slate-500">从题库中选择最适合当前内容的题目</p>
                </div>
                <button onClick={() => setIsQuestionPickerOpen(false)} className="p-2.5 hover:bg-white rounded-full shadow-sm transition-all text-slate-400">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-8 overflow-y-auto space-y-4 custom-scrollbar">
                <div className="flex gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="text" placeholder="搜索题库关键字..." className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all" />
                  </div>
                  <select className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none font-bold text-slate-600">
                    <option>全部类型</option>
                    <option>笔试题</option>
                    <option>面试题</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {mockQuestions.map(q => (
                    <div key={q.id} className="p-5 bg-white border border-slate-100 rounded-[1.5rem] flex items-center gap-5 hover:border-indigo-200 hover:bg-indigo-50/10 transition-all cursor-pointer group">
                      <div className="relative flex items-center justify-center">
                        <input type="checkbox" className="peer w-6 h-6 rounded-lg border-slate-200 text-indigo-600 focus:ring-indigo-500 transition-all cursor-pointer" />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-slate-900 text-sm leading-snug">{q.content}</div>
                        <div className="flex gap-2 mt-2">
                          {q.tags?.map(tag => (
                            <span key={tag} className="text-[10px] px-2.5 py-1 bg-slate-100 text-slate-500 rounded-lg font-bold">#{tag}</span>
                          ))}
                        </div>
                      </div>
                      <div className="text-xs font-black text-slate-300 group-hover:text-indigo-300 transition-colors">{q.difficulty}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-8 bg-slate-50 flex justify-end gap-4 border-t border-slate-100">
                <button onClick={() => setIsQuestionPickerOpen(false)} className="px-8 py-3 text-slate-500 font-bold hover:text-slate-700 transition-all">取消</button>
                <button className="px-10 py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">确认调整</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const KGAdminView = ({ nodes, setNodes }: { nodes: KnowledgePoint[], setNodes: React.Dispatch<React.SetStateAction<KnowledgePoint[]>> }) => {
  const [selectedNode, setSelectedNode] = useState<KnowledgePoint | null>(null);
  const [isAddingNode, setIsAddingNode] = useState(false);
  const [newNodeName, setNewNodeName] = useState('');
  const [newNodeParentId, setNewNodeParentId] = useState<string>('');
  const [newNodeDesc, setNewNodeDesc] = useState('');

  const handleAddNode = () => {
    if (!newNodeName.trim()) return;
    const parent = nodes.find(n => n.id === newNodeParentId);
    const newNode: KnowledgePoint = {
      id: `kp_${Date.now()}`,
      name: newNodeName,
      description: newNodeDesc,
      subjectId: parent?.subjectId || 'all',
      parentId: newNodeParentId || undefined,
      level: parent ? parent.level + 1 : 1,
      isLit: false,
      progress: 0,
      relatedQuestions: [],
      relatedPoints: []
    };
    setNodes([...nodes, newNode]);
    setIsAddingNode(false);
    setNewNodeName('');
    setNewNodeDesc('');
    setNewNodeParentId('');
  };

  const handleDeleteNode = (id: string) => {
    if (confirm('确定要删除该知识点及其所有子节点吗？')) {
      const idsToDelete = new Set<string>();
      const findChildren = (parentId: string) => {
        idsToDelete.add(parentId);
        nodes.filter(n => n.parentId === parentId).forEach(child => findChildren(child.id));
      };
      findChildren(id);
      setNodes(nodes.filter(n => !idsToDelete.has(n.id)));
      setSelectedNode(null);
    }
  };

  const getLevelNodes = (level: number) => nodes.filter(kp => kp.level === level);
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-9 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm h-[800px] flex flex-col">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">知识图谱架构器</h3>
            <p className="text-sm text-slate-500 mt-1">可视化构建学科知识网络，建立精准的前置依赖关系</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsAddingNode(true)}
              className="px-6 py-3 bg-slate-50 text-slate-600 rounded-2xl text-sm font-bold hover:bg-slate-100 transition-all flex items-center gap-2"
            >
              <Plus className="w-5 h-5" /> 添加节点
            </button>
            <button 
              onClick={() => alert('知识图谱已同步至学习端')}
              className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center gap-2"
            >
              <Zap className="w-5 h-5" /> 发布图谱
            </button>
          </div>
        </div>
        <div className="flex-1 bg-slate-50/50 rounded-[2rem] border border-slate-100 relative overflow-auto p-12 custom-scrollbar">
          <div className="min-w-[1000px] flex flex-col items-center gap-24">
            {/* Level 1 */}
            <div className="flex gap-16">
              {getLevelNodes(1).map(node => (
                <div key={node.id} className="flex flex-col items-center gap-20">
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setSelectedNode(node)}
                    className={cn(
                      "w-48 h-20 rounded-[1.5rem] border-2 flex items-center justify-center text-center p-4 cursor-pointer transition-all shadow-xl relative group",
                      selectedNode?.id === node.id ? "bg-indigo-600 border-indigo-600 text-white shadow-indigo-200" : "bg-white border-slate-200 text-slate-700 hover:border-indigo-400"
                    )}
                  >
                    <span className="font-black text-sm">{node.name}</span>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleDeleteNode(node.id); }}
                        className="w-6 h-6 bg-rose-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-rose-600 transition-colors"
                        title="删除节点"
                      >
                        <X className="w-3 h-3" />
                      </button>
                      <button 
                        onClick={(e) => { 
                          e.stopPropagation(); 
                          setNewNodeParentId(node.id);
                          setIsAddingNode(true);
                        }}
                        className="w-6 h-6 bg-indigo-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-indigo-600 transition-colors"
                        title="添加子节点"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </motion.div>
                  
                  {/* Level 2 Children */}
                  <div className="flex gap-12">
                    {nodes.filter(kp => kp.parentId === node.id).map(child => (
                      <div key={child.id} className="flex flex-col items-center gap-16 relative">
                        {/* Connection Line */}
                        <div className="absolute -top-16 left-1/2 w-px h-16 bg-slate-300" />
                        
                        <motion.div 
                          whileHover={{ scale: 1.05 }}
                          onClick={() => setSelectedNode(child)}
                          className={cn(
                            "w-40 h-16 rounded-2xl border-2 flex items-center justify-center text-center p-3 cursor-pointer transition-all shadow-lg relative group",
                            selectedNode?.id === child.id ? "bg-indigo-500 border-indigo-500 text-white shadow-indigo-100" : "bg-white border-slate-200 text-slate-600 hover:border-indigo-400"
                          )}
                        >
                          <span className="font-bold text-xs">{child.name}</span>
                          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={(e) => { e.stopPropagation(); handleDeleteNode(child.id); }}
                              className="w-5 h-5 bg-rose-500 text-white rounded-full flex items-center justify-center shadow-md hover:bg-rose-600 transition-colors"
                              title="删除节点"
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                            <button 
                              onClick={(e) => { 
                                e.stopPropagation(); 
                                setNewNodeParentId(child.id);
                                setIsAddingNode(true);
                              }}
                              className="w-5 h-5 bg-indigo-500 text-white rounded-full flex items-center justify-center shadow-md hover:bg-indigo-600 transition-colors"
                              title="添加子节点"
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </motion.div>
                        
                        {/* Level 3 Children */}
                        <div className="flex gap-6">
                          {nodes.filter(kp => kp.parentId === child.id).map(grandChild => (
                            <div key={grandChild.id} className="relative group">
                              <div className="absolute -top-16 left-1/2 w-px h-16 bg-slate-200" />
                              <motion.div 
                                whileHover={{ scale: 1.05 }}
                                onClick={() => setSelectedNode(grandChild)}
                                className={cn(
                                  "w-32 h-14 rounded-xl border-2 flex items-center justify-center text-center p-2 cursor-pointer transition-all shadow-md relative",
                                  selectedNode?.id === grandChild.id ? "bg-indigo-400 border-indigo-400 text-white" : "bg-white border-slate-200 text-slate-500 hover:border-indigo-300"
                                )}
                              >
                                <span className="text-[10px] font-bold">{grandChild.name}</span>
                                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button 
                                    onClick={(e) => { e.stopPropagation(); handleDeleteNode(grandChild.id); }}
                                    className="w-4 h-4 bg-rose-500 text-white rounded-full flex items-center justify-center shadow-sm hover:bg-rose-600 transition-colors"
                                    title="删除节点"
                                  >
                                    <X className="w-2 h-2" />
                                  </button>
                                  <button 
                                    onClick={(e) => { 
                                      e.stopPropagation(); 
                                      setNewNodeParentId(grandChild.id);
                                      setIsAddingNode(true);
                                    }}
                                    className="w-4 h-4 bg-indigo-500 text-white rounded-full flex items-center justify-center shadow-sm hover:bg-indigo-600 transition-colors"
                                    title="添加子节点"
                                  >
                                    <Plus className="w-2 h-2" />
                                  </button>
                                </div>
                              </motion.div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="lg:col-span-3 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col">
        <h3 className="text-xl font-black text-slate-900 mb-8">节点配置中心</h3>
        {selectedNode ? (
          <div className="space-y-8 flex-1 overflow-y-auto custom-scrollbar pr-2">
            <div className="p-6 bg-indigo-50 rounded-[2rem] border border-indigo-100 relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-indigo-600/5 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="text-[10px] font-bold text-indigo-600 uppercase mb-1 tracking-widest">当前编辑</div>
                <input 
                  type="text"
                  value={selectedNode.name}
                  onChange={(e) => {
                    const newNodes = nodes.map(n => n.id === selectedNode.id ? { ...n, name: e.target.value } : n);
                    setNodes(newNodes);
                    setSelectedNode({ ...selectedNode, name: e.target.value });
                  }}
                  className="text-2xl font-black text-slate-900 leading-tight bg-transparent border-none outline-none w-full focus:ring-2 focus:ring-indigo-500/20 rounded-lg"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">层级属性</label>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="text-[10px] text-slate-400 mb-0.5">节点层级</div>
                    <div className="font-bold text-slate-900">Level {selectedNode.level}</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="text-[10px] text-slate-400 mb-0.5">父级节点</div>
                    <div className="font-bold text-indigo-600 truncate">
                      {nodes.find(kp => kp.id === selectedNode.parentId)?.name || '顶级节点'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">节点描述</label>
                <textarea 
                  rows={4}
                  value={selectedNode.description}
                  onChange={(e) => {
                    const newNodes = nodes.map(n => n.id === selectedNode.id ? { ...n, description: e.target.value } : n);
                    setNodes(newNodes);
                    setSelectedNode({ ...selectedNode, description: e.target.value });
                  }}
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none leading-relaxed"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">关联资源建设</label>
                <div className="space-y-3">
                  <button className="w-full p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between group hover:border-indigo-600 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center group-hover:bg-indigo-600 transition-all">
                        <Target className="w-4 h-4 text-indigo-600 group-hover:text-white transition-all" />
                      </div>
                      <span className="text-xs font-bold text-slate-700">关联笔试试题 ({(selectedNode.relatedQuestions || []).length})</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600" />
                  </button>
                  <button className="w-full p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between group hover:border-indigo-600 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center group-hover:bg-emerald-600 transition-all">
                        <FileText className="w-4 h-4 text-emerald-600 group-hover:text-white transition-all" />
                      </div>
                      <span className="text-xs font-bold text-slate-700">关联面试素材 (0)</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600" />
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-col gap-3">
                <button 
                  onClick={() => handleDeleteNode(selectedNode.id)}
                  className="w-full py-4 bg-rose-50 text-rose-600 rounded-2xl text-sm font-bold hover:bg-rose-100 transition-all flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" /> 删除该节点
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 opacity-40">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center">
              <Network className="w-10 h-10 text-slate-300" />
            </div>
            <p className="text-sm text-slate-500 max-w-[180px]">请在左侧图谱中点击任意节点进行详细配置</p>
          </div>
        )}
      </div>

      {/* Add Node Modal */}
      <AnimatePresence>
        {isAddingNode && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold">添加新知识点</h3>
                <button onClick={() => setIsAddingNode(false)} className="p-2 hover:bg-slate-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">节点名称</label>
                  <input 
                    type="text" 
                    value={newNodeName}
                    onChange={(e) => setNewNodeName(e.target.value)}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold" 
                    placeholder="输入名称..." 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">父级节点</label>
                  <select 
                    value={newNodeParentId}
                    onChange={(e) => setNewNodeParentId(e.target.value)}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
                  >
                    <option value="">无 (顶级节点)</option>
                    {nodes.map(kp => (
                      <option key={kp.id} value={kp.id}>{kp.name} (Level {kp.level})</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">描述</label>
                  <textarea 
                    rows={3} 
                    value={newNodeDesc}
                    onChange={(e) => setNewNodeDesc(e.target.value)}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none font-medium" 
                    placeholder="输入描述..." 
                  />
                </div>
              </div>
              <div className="p-8 bg-slate-50 flex justify-end gap-4">
                <button onClick={() => setIsAddingNode(false)} className="px-6 py-3 text-slate-500 font-bold">取消</button>
                <button 
                  onClick={handleAddNode}
                  className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100"
                >
                  确认添加
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};


const StatsAdminView = () => {
  const data = [
    { name: 'Mon', users: 400, completion: 240, active: 320 },
    { name: 'Tue', users: 300, completion: 139, active: 280 },
    { name: 'Wed', users: 200, completion: 980, active: 150 },
    { name: 'Thu', users: 278, completion: 390, active: 240 },
    { name: 'Fri', users: 189, completion: 480, active: 190 },
    { name: 'Sat', users: 239, completion: 380, active: 210 },
    { name: 'Sun', users: 349, completion: 430, active: 300 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: '总注册用户', value: '12,480', trend: '+12%', color: 'text-indigo-600' },
          { label: '今日活跃', value: '3,240', trend: '+5%', color: 'text-emerald-600' },
          { label: '平均正确率', value: '88.5%', trend: '-2%', color: 'text-amber-600' },
          { label: '图谱点亮率', value: '42.1%', trend: '+8%', color: 'text-rose-600' },
        ].map(stat => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="text-xs font-bold text-slate-400 uppercase mb-2">{stat.label}</div>
            <div className={cn("text-2xl font-bold", stat.color)}>{stat.value}</div>
            <div className={cn("text-[10px] mt-1 font-bold", stat.trend.startsWith('+') ? 'text-emerald-500' : 'text-rose-500')}>
              {stat.trend} 较上周
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-lg mb-6">学习行为趋势</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Line type="monotone" dataKey="users" stroke="#6366F1" strokeWidth={3} dot={{ r: 4, fill: '#6366F1' }} />
                <Line type="monotone" dataKey="completion" stroke="#10B981" strokeWidth={3} dot={{ r: 4, fill: '#10B981' }} />
                <Line type="monotone" dataKey="active" stroke="#F59E0B" strokeWidth={3} dot={{ r: 4, fill: '#F59E0B' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-lg mb-6">热门专题排行</h3>
          <div className="space-y-4">
            {[
              { name: '行测常识判断', users: 4200, rate: 92 },
              { name: '申论大作文精讲', users: 3800, rate: 85 },
              { name: '判断推理技巧', users: 3100, rate: 78 },
              { name: '资料分析速算', users: 2900, rate: 88 },
              { name: '结构化面试真题', users: 2400, rate: 95 },
            ].map((item, idx) => (
              <div key={item.name} className="flex items-center gap-4">
                <div className="w-6 font-bold text-slate-300">0{idx + 1}</div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-bold text-slate-700">{item.name}</span>
                    <span className="text-slate-400">{item.users} 人学习</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500" style={{ width: `${item.rate}%` }} />
                  </div>
                </div>
                <div className="text-xs font-bold text-indigo-600">{item.rate}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


const TopicAdminView = ({ subjects, setSubjects, knowledgePoints, setKnowledgePoints }: { 
  subjects: Subject[], 
  setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>,
  knowledgePoints: KnowledgePoint[],
  setKnowledgePoints: React.Dispatch<React.SetStateAction<KnowledgePoint[]>>
}) => {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [isAddSubjectOpen, setIsAddSubjectOpen] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState('');
  
  const [isAddTopicOpen, setIsAddTopicOpen] = useState(false);
  const [newTopicName, setNewTopicName] = useState('');

  const [isAddKPOpen, setIsAddKPOpen] = useState(false);
  const [targetModuleId, setTargetModuleId] = useState<string | null>(null);
  const [newKPName, setNewKPName] = useState('');
  const [newKPDesc, setNewKPDesc] = useState('');

  const [isEditTopicOpen, setIsEditTopicOpen] = useState(false);
  const [editingTopic, setEditingTopic] = useState<{id: string, name: string} | null>(null);

  const [isEditKPOpen, setIsEditKPOpen] = useState(false);
  const [editingKP, setEditingKP] = useState<KnowledgePoint | null>(null);

  const handleUpdateTopic = () => {
    if (!editingTopic || !selectedSubject) return;
    const updatedSubjects = subjects.map(s => {
      if (s.id === selectedSubject.id) {
        return {
          ...s,
          structure: s.structure.map(m => m.id === editingTopic.id ? { ...m, name: editingTopic.name } : m)
        };
      }
      return s;
    });
    setSubjects(updatedSubjects);
    setSelectedSubject(updatedSubjects.find(s => s.id === selectedSubject.id) || null);
    setIsEditTopicOpen(false);
    setEditingTopic(null);
  };

  const totalSubjects = subjects?.length || 0;
  const totalTopics = (subjects || []).reduce((acc, s) => acc + (s.structure?.length || 0), 0);
  const totalPoints = (subjects || []).reduce((acc, s) => acc + (s.structure || []).reduce((a, t) => a + (t.points?.length || 0), 0), 0);

  const handleAddSubject = () => {
    if (!newSubjectName.trim()) return;
    const newSubject: Subject = {
      id: `s_${Date.now()}`,
      name: newSubjectName,
      structure: []
    };
    setSubjects([...subjects, newSubject]);
    setNewSubjectName('');
    setIsAddSubjectOpen(false);
  };

  const handleAddTopic = () => {
    if (!newTopicName.trim() || !selectedSubject) return;
    const newTopic = {
      id: `m_${Date.now()}`,
      name: newTopicName,
      points: []
    };
    const updatedSubjects = subjects.map(s => 
      s.id === selectedSubject.id 
        ? { ...s, structure: [...s.structure, newTopic] } 
        : s
    );
    setSubjects(updatedSubjects);
    setSelectedSubject({ ...selectedSubject, structure: [...selectedSubject.structure, newTopic] });
    setNewTopicName('');
    setIsAddTopicOpen(false);
  };

  const handleAddKP = () => {
    if (!newKPName.trim() || !selectedSubject || !targetModuleId) return;
    const newKP: KnowledgePoint = {
      id: `kp_${Date.now()}`,
      name: newKPName,
      description: newKPDesc,
      subjectId: selectedSubject.id,
      level: 1,
      isLit: false,
      progress: 0,
      relatedQuestions: [],
      relatedPoints: []
    };
    
    setKnowledgePoints([...knowledgePoints, newKP]);
    
    const updatedSubjects = subjects.map(s => {
      if (s.id === selectedSubject.id) {
        const newStructure = s.structure.map(m => 
          m.id === targetModuleId ? { ...m, points: [...m.points, newKP.id] } : m
        );
        return { ...s, structure: newStructure };
      }
      return s;
    });
    
    setSubjects(updatedSubjects);
    const newSelectedSubject = updatedSubjects.find(s => s.id === selectedSubject.id) || null;
    setSelectedSubject(newSelectedSubject);
    
    setNewKPName('');
    setNewKPDesc('');
    setIsAddKPOpen(false);
  };

  const handleUpdateKP = () => {
    if (!editingKP) return;
    const updatedKPs = knowledgePoints.map(kp => kp.id === editingKP.id ? editingKP : kp);
    setKnowledgePoints(updatedKPs);
    setIsEditKPOpen(false);
    setEditingKP(null);
  };

  const handleDeleteTopic = (topicId: string) => {
    if (!selectedSubject || !confirm('确定要删除该专题及其所有关联吗？')) return;
    const updatedSubjects = subjects.map(s => {
      if (s.id === selectedSubject.id) {
        return { ...s, structure: s.structure.filter(m => m.id !== topicId) };
      }
      return s;
    });
    setSubjects(updatedSubjects);
    setSelectedSubject(updatedSubjects.find(s => s.id === selectedSubject.id) || null);
  };

  return (
    <div className="space-y-8">
      {/* Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: '学科总数', value: totalSubjects, icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: '专题结构', value: totalTopics, icon: Layers, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: '涵盖知识点', value: totalPoints, icon: Target, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex items-center gap-6">
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center", stat.bg)}>
              <stat.icon className={cn("w-7 h-7", stat.color)} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-3xl font-black text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">公考专题体系</h3>
            <p className="text-sm text-slate-500 mt-1">构建多维学科架构，精细化管理知识脉络</p>
          </div>
          <button 
            onClick={() => setIsAddSubjectOpen(true)}
            className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" /> 新增学科
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects.map(subject => (
            <div 
              key={subject.id} 
              onClick={() => setSelectedSubject(subject)}
              className={cn(
                "p-6 border rounded-[2rem] cursor-pointer transition-all relative group",
                selectedSubject?.id === subject.id ? "border-indigo-600 bg-indigo-50/30 shadow-lg ring-4 ring-indigo-50" : "border-slate-100 hover:border-indigo-200 hover:shadow-md"
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-white rounded-xl border border-slate-100 flex items-center justify-center shadow-sm">
                  <span className="text-lg">📚</span>
                </div>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg">{(subject.structure?.length || 0)} 专题</span>
              </div>
              <h4 className="font-black text-slate-900 text-lg mb-2">{subject.name}</h4>
              <div className="flex flex-wrap gap-1">
                {subject.structure.slice(0, 2).map(st => (
                  <span key={st.id} className="text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                    {st.name}
                  </span>
                ))}
                {(subject.structure?.length || 0) > 2 && <span className="text-[10px] text-slate-400">...</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedSubject && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-8 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                    <Layers className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900">专题结构: {selectedSubject.name}</h3>
                    <p className="text-sm text-slate-500">管理该学科下的专题模块与知识点</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsAddTopicOpen(true)}
                  className="px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-100 transition-all flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> 新增专题
                </button>
              </div>

              <div className="space-y-6">
                {selectedSubject.structure.map(module => (
                  <div key={module.id} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-black text-slate-900 flex items-center gap-2">
                        <div className="w-2 h-2 bg-indigo-500 rounded-full" /> {module.name}
                        <button 
                          onClick={() => {
                            setEditingTopic({ id: module.id, name: module.name });
                            setIsEditTopicOpen(true);
                          }}
                          className="p-1 text-slate-400 hover:text-indigo-600 transition-colors"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                      </h4>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => {
                            setTargetModuleId(module.id);
                            setIsAddKPOpen(true);
                          }}
                          className="text-[10px] text-indigo-600 font-bold hover:underline"
                        >
                          + 添加知识点
                        </button>
                        <button 
                          onClick={() => handleDeleteTopic(module.id)}
                          className="text-[10px] text-rose-500 font-bold hover:underline"
                        >
                          删除专题
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {module.points.map(pId => {
                        const kp = knowledgePoints.find(p => p.id === pId);
                        return kp ? (
                          <div key={pId} className="bg-white p-4 rounded-2xl border border-slate-100 flex justify-between items-center group hover:border-indigo-200 transition-all">
                            <div>
                              <div className="text-sm font-bold text-slate-800">{kp.name}</div>
                              <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{kp.description}</div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => {
                                  setEditingKP(kp);
                                  setIsEditKPOpen(true);
                                }}
                                className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button 
                                onClick={() => {
                                  if (!confirm('确定要删除该知识点吗？')) return;
                                  const updatedKPs = knowledgePoints.filter(p => p.id !== pId);
                                  setKnowledgePoints(updatedKPs);
                                  const updatedSubjects = subjects.map(s => ({
                                    ...s,
                                    structure: s.structure.map(m => ({
                                      ...m,
                                      points: m.points.filter(id => id !== pId)
                                    }))
                                  }));
                                  setSubjects(updatedSubjects);
                                  setSelectedSubject(updatedSubjects.find(s => s.id === selectedSubject.id) || null);
                                }}
                                className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>
                ))}
                {(selectedSubject.structure?.length || 0) === 0 && (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                      <Layers className="w-8 h-8 text-slate-300" />
                    </div>
                    <p className="text-slate-400 text-sm">该学科下暂无专题结构，请点击上方按钮新增</p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="bg-indigo-900 p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 blur-3xl" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 fill-white" />
                    </div>
                    <h3 className="font-bold text-xl tracking-tight">AI 体系优化建议</h3>
                  </div>
                  <div className="space-y-6">
                    <div className="p-5 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-md">
                      <div className="text-[10px] font-bold text-indigo-300 uppercase mb-2 tracking-widest">结构合理性分析</div>
                      <p className="text-sm text-indigo-50 leading-relaxed">
                        当前“{selectedSubject.name}”的知识点分布较为集中。建议在“{selectedSubject.structure[0]?.name || '核心模块'}”中增加更多实战案例关联，以提升学员的应用能力。
                      </p>
                    </div>
                    <div className="p-5 bg-indigo-500/30 rounded-2xl border border-indigo-400/30 backdrop-blur-md">
                      <div className="text-[10px] font-bold text-white uppercase mb-2 tracking-widest">关联度预警</div>
                      <p className="text-sm text-indigo-50 leading-relaxed">
                        检测到有 3 个知识点尚未关联任何历年真题，建议尽快补充相关题目以完善体系。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Subject Modal */}
      <AnimatePresence>
        {isAddSubjectOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold">新增学科</h3>
                <button onClick={() => setIsAddSubjectOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-8 space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">学科名称</label>
                  <input 
                    type="text" 
                    value={newSubjectName}
                    onChange={(e) => setNewSubjectName(e.target.value)}
                    placeholder="例如：申论、面试技巧..."
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
                  />
                </div>
              </div>
              <div className="p-8 bg-slate-50 flex justify-end gap-3">
                <button onClick={() => setIsAddSubjectOpen(false)} className="px-6 py-3 text-slate-500 font-bold">取消</button>
                <button 
                  onClick={handleAddSubject}
                  className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100"
                >
                  确认新增
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Topic Modal */}
      <AnimatePresence>
        {isAddTopicOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold">新增专题</h3>
                <button onClick={() => setIsAddTopicOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-8 space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">专题名称</label>
                  <input 
                    type="text" 
                    value={newTopicName}
                    onChange={(e) => setNewTopicName(e.target.value)}
                    placeholder="例如：常识判断、言语理解..."
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
                  />
                </div>
              </div>
              <div className="p-8 bg-slate-50 flex justify-end gap-3">
                <button onClick={() => setIsAddTopicOpen(false)} className="px-6 py-3 text-slate-500 font-bold">取消</button>
                <button 
                  onClick={handleAddTopic}
                  className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100"
                >
                  确认新增
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Knowledge Point Modal */}
      <AnimatePresence>
        {isAddKPOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold">添加知识点</h3>
                <button onClick={() => setIsAddKPOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">知识点名称</label>
                  <input 
                    type="text" 
                    value={newKPName}
                    onChange={(e) => setNewKPName(e.target.value)}
                    placeholder="输入名称..."
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">知识点描述</label>
                  <textarea 
                    rows={3}
                    value={newKPDesc}
                    onChange={(e) => setNewKPDesc(e.target.value)}
                    placeholder="输入描述..."
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
                  />
                </div>
              </div>
              <div className="p-8 bg-slate-50 flex justify-end gap-3">
                <button onClick={() => setIsAddKPOpen(false)} className="px-6 py-3 text-slate-500 font-bold">取消</button>
                <button 
                  onClick={handleAddKP}
                  className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100"
                >
                  确认添加
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Topic Modal */}
      <AnimatePresence>
        {isEditTopicOpen && editingTopic && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold">编辑专题名称</h3>
                <button onClick={() => setIsEditTopicOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">专题名称</label>
                  <input 
                    type="text" 
                    value={editingTopic.name}
                    onChange={(e) => setEditingTopic({ ...editingTopic, name: e.target.value })}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold" 
                  />
                </div>
              </div>
              <div className="p-8 bg-slate-50 flex justify-end gap-4">
                <button onClick={() => setIsEditTopicOpen(false)} className="px-6 py-3 text-slate-500 font-bold">取消</button>
                <button 
                  onClick={handleUpdateTopic}
                  className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100"
                >
                  确认修改
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Knowledge Point Modal */}
      <AnimatePresence>
        {isEditKPOpen && editingKP && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold">设置知识点</h3>
                <button onClick={() => setIsEditKPOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto custom-scrollbar">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">知识点名称</label>
                  <input 
                    type="text" 
                    value={editingKP.name}
                    onChange={(e) => setEditingKP({ ...editingKP, name: e.target.value })}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">考频</label>
                    <select 
                      value={editingKP.frequency || '常考'}
                      onChange={(e) => setEditingKP({ ...editingKP, frequency: e.target.value as any })}
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
                    >
                      <option value="常考">常考</option>
                      <option value="必考">必考</option>
                      <option value="偶尔考">偶尔考</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">难度 (1-5)</label>
                    <input 
                      type="number" 
                      min="1"
                      max="5"
                      value={editingKP.difficulty || 3}
                      onChange={(e) => setEditingKP({ ...editingKP, difficulty: parseInt(e.target.value) })}
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 font-bold"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">知识点描述</label>
                  <textarea 
                    rows={3}
                    value={editingKP.description}
                    onChange={(e) => setEditingKP({ ...editingKP, description: e.target.value })}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
                  />
                </div>
              </div>
              <div className="p-8 bg-slate-50 flex justify-end gap-3">
                <button onClick={() => setIsEditKPOpen(false)} className="px-6 py-3 text-slate-500 font-bold">取消</button>
                <button 
                  onClick={handleUpdateKP}
                  className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100"
                >
                  保存修改
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Learner Components ---

const ChatModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([
    { role: 'ai', content: '你好！我是你的专属公考AI学习助手。无论是行测、申论还是面试，有什么我可以帮你的吗？' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `你是一个专业的公务员考试（公考）辅导AI助手。请回答以下用户的问题：\n\n用户：${userMessage}`,
        config: {
          systemInstruction: "你是一个专业的公务员考试辅导老师。你的回答应该专业、准确、有针对性。如果用户问及非公考相关问题，请委婉地引导回公考学习上。",
        }
      });

      setMessages(prev => [...prev, { role: 'ai', content: response.text || '抱歉，我暂时无法回答这个问题。' }]);
    } catch (error) {
      console.error("AI Chat Error:", error);
      setMessages(prev => [...prev, { role: 'ai', content: '抱歉，网络连接出现问题，请稍后再试。' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-[101] max-w-[430px] mx-auto h-[80dvh] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-white/80 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center relative overflow-hidden border border-indigo-100">
                  <img src="https://api.dicebear.com/7.x/thumbs/svg?seed=SmartLearner&backgroundColor=6366f1" alt="AI Assistant" className="w-full h-full object-cover scale-110" />
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full z-10" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">公考AI助手</h3>
                  <p className="text-[10px] text-emerald-600 font-medium">在线中</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              {messages.map((msg, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={idx}
                  className={cn(
                    "flex max-w-[85%]",
                    msg.role === 'user' ? "ml-auto justify-end" : "mr-auto justify-start"
                  )}
                >
                  <div className={cn(
                    "p-3 rounded-2xl text-sm leading-relaxed",
                    msg.role === 'user' 
                      ? "bg-indigo-600 text-white rounded-br-sm" 
                      : "bg-white border border-slate-100 text-slate-700 rounded-bl-sm shadow-sm"
                  )}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex max-w-[85%] mr-auto justify-start"
                >
                  <div className="p-3 rounded-2xl text-sm leading-relaxed bg-white border border-slate-100 text-slate-700 rounded-bl-sm shadow-sm flex items-center gap-2">
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-slate-100">
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full p-1.5 pl-4 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="问我任何公考问题..."
                  disabled={isLoading}
                  className="flex-1 bg-transparent border-none outline-none text-sm text-slate-700 placeholder:text-slate-400 disabled:opacity-50"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="w-9 h-9 bg-indigo-600 text-white rounded-full flex items-center justify-center disabled:opacity-50 disabled:bg-slate-300 transition-colors shrink-0"
                >
                  <Zap className="w-4 h-4 fill-white" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const TimelineCard = ({ item, onClick }: { item: any, onClick: () => void }) => (
  <div onClick={onClick} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer">
    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500 mb-2">{item.date}</div>
    <h4 className="font-black text-lg text-slate-900 mb-2">{item.title}</h4>
    <p className="text-sm text-slate-500 mb-4">{item.summary}</p>
    <div className="flex items-center justify-between">
      <span className={cn("text-[10px] font-bold px-2 py-1 rounded-lg", item.isCompleted ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700")}>
        {item.isCompleted ? '已完成' : '进行中'}
      </span>
    </div>
  </div>
);

const TimelineView = ({ items, onSelect }: { items: any[], onSelect: (item: any) => void }) => (
  <div className="space-y-6">
    {items.map((item, index) => (
      <div key={item.id} className="flex gap-4">
        {/* Timeline line */}
        <div className="flex flex-col items-center">
          <div className="w-3 h-3 rounded-full bg-indigo-500 border-4 border-indigo-100" />
          {index < items.length - 1 && <div className="w-0.5 flex-1 bg-slate-200 my-1" />}
        </div>
        {/* Card */}
        <div className="flex-1 pb-4">
          <TimelineCard item={item} onClick={() => onSelect(item)} />
        </div>
      </div>
    ))}
  </div>
);

const DailyLearnerDetailView = ({ item, onBack, onStudy, onPractice, onInterview }: { item: any, onBack: () => void, onStudy: (item: any) => void, onPractice: (item: any) => void, onInterview: (item: any) => void }) => {
  const [isCompleted, setIsCompleted] = useState(item.isCompleted || false);
  const [activeSection, setActiveSection] = useState('content');
  const [showShareModal, setShowShareModal] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const sections = [
    { id: 'content', label: '正文学习', icon: FileText },
    { id: 'elements', label: '核心要素', icon: Zap },
    { id: 'expert', label: '专家解读', icon: MessageSquare },
    { id: 'questions', label: '实战演练', icon: PenTool },
  ];

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    const element = document.getElementById('pdf-content');
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${item.title}.pdf`);
    } catch (error) {
      console.error('PDF generation failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const ShareModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl"
      >
        <div className="p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">分享学习内容</h3>
            <button onClick={() => setShowShareModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <button className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-all group">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">图文</span>
            </button>
            <button className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-all group">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <Mic className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">音频</span>
            </button>
            <button className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-amber-50 text-amber-600 hover:bg-amber-100 transition-all group">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <Video className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">视频</span>
            </button>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">分享链接</span>
              <button className="text-indigo-600 text-[10px] font-black uppercase tracking-widest hover:underline">复制链接</button>
            </div>
            <div className="text-xs text-slate-600 truncate bg-white p-3 rounded-xl border border-slate-100">
              https://ais-pre-m6ribmaan3m4om5agafi53.run.app/daily/{item.id}
            </div>
          </div>

          <button 
            onClick={() => setShowShareModal(false)}
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all"
          >
            完成
          </button>
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen -mx-5 -mt-6 relative">
      {showShareModal && <ShareModal />}
      
      {/* Sticky Header */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-100/50 px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-slate-200 transition-all active:scale-90">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h2 className="text-lg font-black text-slate-900 tracking-tight">深度学习</h2>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowShareModal(true)}
            className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button 
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="p-2 text-slate-400 hover:text-indigo-600 transition-colors disabled:opacity-50"
          >
            {isDownloading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
          </button>
          <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
            <Bookmark className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-48 px-5 py-6 flex gap-6">
        {/* Left Side Navigation (Integrated) */}
        <div className="hidden lg:block w-48 shrink-0 sticky top-24 self-start space-y-2">
          {sections.map(s => (
            <button
              key={s.id}
              onClick={() => {
                setActiveSection(s.id);
                document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={cn(
                "w-full flex items-center gap-3 p-4 rounded-2xl transition-all text-left",
                activeSection === s.id ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100 font-black" : "bg-white text-slate-500 hover:bg-slate-50"
              )}
            >
              <s.icon className="w-4 h-4" />
              <span className="text-xs">{s.label}</span>
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div id="pdf-content" className="flex-1 space-y-8">
          {/* CCTV-style Header */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-full uppercase tracking-widest">今日必读</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-black rounded-full uppercase tracking-widest">{item.date || '2024-03-11'}</span>
              </div>
              {item.type !== 'current_affairs' && (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-3 py-1 rounded-full">
                    <Zap className="w-3 h-3 fill-amber-600" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{item.frequency || '常考'}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">
                    <BarChart3 className="w-3 h-3" />
                    <span className="text-[10px] font-black uppercase tracking-widest">难度 {item.difficulty || 3}</span>
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between gap-6 mb-6">
              <h2 className="font-black text-3xl leading-tight text-slate-900 flex-1">{item.title}</h2>
              <button className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100 hover:scale-110 transition-transform shrink-0">
                <Play className="w-6 h-6 fill-white ml-1" />
              </button>
            </div>
            <div className="flex items-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-t border-slate-50 pt-6">
              <span className="flex items-center gap-2"><BookOpen className="w-4 h-4 text-indigo-500" /> 来源：{item.source || '官方发布'}</span>
              <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-indigo-500" /> 预计学习：15分钟</span>
              <span className="flex items-center gap-2"><Eye className="w-4 h-4 text-indigo-500" /> {1369 + (item.id?.length || 0) * 7} 阅读</span>
            </div>
          </div>

          {/* Media Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="aspect-video bg-slate-900 rounded-[2.5rem] relative overflow-hidden group shadow-xl">
              <img src={`https://picsum.photos/seed/${item.id || 'study'}/800/450`} alt="Video Thumbnail" className="absolute inset-0 w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30 hover:scale-110 transition-transform cursor-pointer shadow-2xl">
                  <Play className="w-6 h-6 text-white fill-white ml-1" />
                </div>
              </div>
              <div className="absolute bottom-4 left-6 text-white font-black text-xs tracking-widest flex items-center gap-2">
                <Video className="w-4 h-4" /> 视频讲解 · 核心考点
              </div>
            </div>

            <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-6 group hover:border-indigo-200 transition-all">
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-indigo-600 transition-all">
                <Mic className="w-6 h-6 text-indigo-600 group-hover:text-white transition-all" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">音频导读 · 08:12</span>
                  <span className="text-[10px] font-black text-indigo-600">正在播放</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden relative">
                  <div className="h-full bg-indigo-600 w-1/3" />
                </div>
              </div>
              <button className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform shrink-0">
                <Play className="w-4 h-4 fill-white ml-0.5" />
              </button>
            </div>
          </div>

          {/* Content Sections */}
          <div className="space-y-12">
            {/* 1. Core Elements (Moved up) */}
            <div id="elements" className="scroll-mt-24">
              <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8 relative">
                <div className="absolute -left-3 top-10 w-1.5 h-12 bg-amber-500 rounded-full" />
                <div className="text-[10px] font-black text-amber-600 uppercase tracking-widest flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  核心要素提炼
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {(item.coreElements || []).map((el: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-4 p-6 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-amber-200 transition-colors group">
                      <div className="w-8 h-8 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center text-xs font-black shrink-0 group-hover:bg-amber-500 group-hover:text-white transition-all">
                        {idx + 1}
                      </div>
                      <span className="text-sm text-slate-700 font-black leading-relaxed">{el}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Text Content */}
            <div id="content" className="scroll-mt-24 space-y-8">
              <div className="prose prose-slate max-w-none bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative">
                <div className="absolute -left-3 top-10 w-1.5 h-12 bg-indigo-600 rounded-full" />
                <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-8 flex items-center gap-2">
                  正文深度学习
                </div>
                <div className="text-slate-700 leading-[2] text-lg whitespace-pre-wrap font-medium font-serif">
                  {item.content}
                </div>
              </div>
            </div>

            {/* 3. Expert Interpretation */}
            <div id="expert" className="scroll-mt-24">
              <div className="bg-slate-900 p-12 rounded-[3rem] shadow-2xl space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 blur-3xl" />
                
                <div className="text-[10px] font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2 relative z-10">
                  <MessageSquare className="w-4 h-4" />
                  专家深度解读
                </div>
                <div className="relative z-10">
                  <div className="absolute -left-6 -top-4 text-6xl text-emerald-500/20 font-serif">“</div>
                  <p className="text-lg text-emerald-50 leading-[1.8] font-medium italic px-4">
                    {item.expertInterpretation}
                  </p>
                  <div className="absolute -right-2 bottom-0 text-6xl text-emerald-500/20 font-serif">”</div>
                </div>
                <div className="flex items-center gap-4 pt-6 border-t border-white/5 relative z-10">
                  <div className="w-12 h-12 rounded-full border-2 border-emerald-500/30 p-1">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Expert" alt="Expert" className="w-full h-full rounded-full bg-emerald-100" />
                  </div>
                  <div>
                    <div className="text-sm font-black text-white">王教授</div>
                    <div className="text-[10px] text-emerald-400 font-bold">公考研究院 首席分析师</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Practical Questions */}
            <div id="questions" className="scroll-mt-24 space-y-8">
              <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-10 relative">
                <div className="absolute -left-3 top-10 w-1.5 h-12 bg-indigo-600 rounded-full" />
                <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2">
                  <PenTool className="w-4 h-4" />
                  实战演练
                </div>

                {/* Example Questions */}
                {item.exampleQuestions?.length > 0 && (
                  <div className="space-y-6">
                    <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                      精选例题
                    </h4>
                    <div className="space-y-4">
                      {item.exampleQuestions.map((qId: string) => {
                        const q = mockQuestions.find(mq => mq.id === qId);
                        return q ? (
                          <div key={q.id} className="p-6 bg-indigo-50/50 rounded-[2rem] border border-indigo-100/50">
                            <p className="text-sm text-slate-800 font-medium mb-4 leading-relaxed">{q.content}</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {q.options?.map((opt, i) => (
                                <div key={i} className="px-4 py-3 bg-white rounded-xl text-xs text-slate-600 border border-slate-100">
                                  {String.fromCharCode(65 + i)}. {opt}
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}

                {/* Analogy Questions */}
                {item.analogyQuestions?.length > 0 && (
                  <div className="space-y-6">
                    <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-600 rounded-full" />
                      举一反三
                    </h4>
                    <div className="space-y-4">
                      {item.analogyQuestions.map((qId: string) => {
                        const q = mockQuestions.find(mq => mq.id === qId);
                        return q ? (
                          <div key={q.id} className="p-6 bg-emerald-50/50 rounded-[2rem] border border-emerald-100/50">
                            <p className="text-sm text-slate-800 font-medium mb-4 leading-relaxed">{q.content}</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {q.options?.map((opt, i) => (
                                <div key={i} className="px-4 py-3 bg-white rounded-xl text-xs text-slate-600 border border-slate-100">
                                  {String.fromCharCode(65 + i)}. {opt}
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}

                {/* Mock Questions */}
                {item.mockQuestions?.length > 0 && (
                  <div className="space-y-6">
                    <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                      <div className="w-2 h-2 bg-amber-600 rounded-full" />
                      模拟演练
                    </h4>
                    <div className="space-y-4">
                      {item.mockQuestions.map((qId: string) => {
                        const q = mockQuestions.find(mq => mq.id === qId);
                        return q ? (
                          <div key={q.id} className="p-6 bg-amber-50/50 rounded-[2rem] border border-amber-100/50">
                            <p className="text-sm text-slate-800 font-medium mb-4 leading-relaxed">{q.content}</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {q.options?.map((opt, i) => (
                                <div key={i} className="px-4 py-3 bg-white rounded-xl text-xs text-slate-600 border border-slate-100">
                                  {String.fromCharCode(65 + i)}. {opt}
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Integrated Action Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[600px] z-50">
        <div className="bg-white/90 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-[2.5rem] p-3 flex items-center gap-3">
          {!isCompleted ? (
            <button 
              onClick={() => setIsCompleted(true)}
              className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              <CheckCircle2 className="w-4 h-4" /> 标记学习完成
            </button>
          ) : (
            <div className="flex-1 py-4 bg-emerald-50 text-emerald-600 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> 已完成学习
            </div>
          )}
          <div className="flex-[1.5] flex gap-2">
            <button 
              onClick={() => onPractice(item)}
              className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest active:scale-[0.98]"
            >
              <PenTool className="w-4 h-4" /> 笔试实战
            </button>
            <button 
              onClick={() => onInterview(item)}
              className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-black shadow-lg shadow-slate-200 hover:bg-black transition-all flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest active:scale-[0.98]"
            >
              <Mic className="w-4 h-4" /> AI 面试
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const TopicLearnerView = ({ onStudy, onPractice }: { onStudy: (item: any) => void, onPractice: (item: any) => void }) => {
  const mainCategories = mockKnowledgePoints.filter(kp => kp.level === 1);

  return (
    <div className="space-y-6 h-[480px] overflow-y-auto pr-3 custom-scrollbar">
      {mainCategories.map(kp => (
        <motion.div 
          key={kp.id}
          whileTap={{ scale: 0.98 }}
          className="bg-white p-6 rounded-[2.5rem] border border-slate-100 relative overflow-hidden group hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-500/5 transition-all"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-50/30 blur-3xl -mr-20 -mt-20 group-hover:bg-indigo-100/30 transition-colors" />
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-5">
                <div className={cn(
                  "w-14 h-14 rounded-[1.5rem] flex items-center justify-center transition-all duration-500",
                  kp.isLit ? "bg-gradient-to-br from-indigo-500 to-violet-600 shadow-xl shadow-indigo-200" : "bg-slate-50 border border-slate-100"
                )}>
                  <BookOpen className={cn("w-7 h-7", kp.isLit ? "text-white" : "text-slate-300")} />
                </div>
                <div>
                  <h4 className="font-black text-lg text-slate-900 tracking-tight">{kp.name}</h4>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        className={cn("h-full", kp.isLit ? "bg-indigo-500" : "bg-slate-300")}
                        initial={{ width: 0 }}
                        animate={{ width: `${kp.progress}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
                      {kp.progress === 100 ? 'Mastered' : `${kp.progress}%`}
                    </span>
                  </div>
                </div>
              </div>
              {kp.isLit && <Zap className="w-5 h-5 text-indigo-500 fill-indigo-500 drop-shadow-[0_0_5px_rgba(99,102,241,0.5)]" />}
            </div>
            <p className="text-sm text-slate-500 mb-8 leading-relaxed font-medium">{kp.description}</p>
            <div className="flex gap-3">
              <button 
                onClick={() => onStudy(kp)}
                className="flex-[1.5] py-3.5 bg-indigo-600 text-white rounded-2xl text-xs font-black hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <BookOpen className="w-4 h-4" />
                进入专题
              </button>
              <button 
                onClick={() => onPractice(kp)}
                className="flex-1 py-3.5 bg-slate-50 border border-slate-100 hover:bg-slate-100 rounded-2xl text-xs font-black text-slate-600 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <FileText className="w-4 h-4" />
                专项练习
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

const FloatingNav = ({ view, onNavigate, expanded, setExpanded }: { view: string, onNavigate: (v: string) => void, expanded: boolean, setExpanded: (e: boolean) => void }) => (
  <div className="fixed left-4 top-1/2 -translate-y-1/2 z-[100]">
    <motion.div 
      className="bg-white/95 backdrop-blur-3xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] rounded-[2.5rem] p-2 border border-white/20 flex flex-col gap-2 overflow-hidden"
      animate={{ 
        width: expanded ? 180 : 64,
        height: expanded ? 'auto' : 64
      }}
      transition={{ type: 'spring', stiffness: 350, damping: 35 }}
    >
      <button 
        onClick={() => setExpanded(!expanded)} 
        className={cn(
          "w-12 h-12 rounded-full transition-all flex items-center justify-center mx-auto",
          !expanded ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : "text-slate-400 hover:bg-slate-100 hover:text-indigo-600"
        )}
      >
        {expanded ? (
          <X className="w-5 h-5" />
        ) : (
          <Menu className="w-5 h-5" />
        )}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col gap-1 pt-2"
          >
            <div className="h-px bg-slate-100 mx-4 mb-2" />
            {[
              { id: 'home', label: '学习主页', icon: Home },
              { id: 'blueprint', label: '知识图谱', icon: Network },
              { id: 'wrong', label: '智能错题', icon: AlertCircle },
              { id: 'report', label: '学习报告', icon: BarChart3 },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => { onNavigate(tab.id); setExpanded(false); }}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-[1.5rem] transition-all relative group",
                  view === tab.id ? "bg-indigo-50 text-indigo-600 font-black" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <tab.icon className="w-5 h-5 shrink-0" />
                <span className="text-xs font-black whitespace-nowrap">
                  {tab.label}
                </span>
                {view === tab.id && (
                  <motion.div layoutId="activeNav" className="absolute left-0 w-1 h-6 bg-indigo-600 rounded-r-full" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  </div>
);

const LearnerHome = () => {
  const [view, setView] = useState<any>('home');
  const [activeTab, setActiveTab] = useState<'daily' | 'topic'>('daily');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [practiceMode, setPracticeMode] = useState<'written' | 'interview'>('written');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [navExpanded, setNavExpanded] = useState(false);

  const navigateTo = (newView: string, item?: any, mode: 'written' | 'interview' = 'written') => {
    setView(newView);
    if (item) setSelectedItem(item);
    setPracticeMode(mode);
  };

  const isMainTab = view === 'home';

  return (
    <div className="min-h-[100dvh] bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 flex justify-center">
      {/* Mobile Container */}
      <div className="w-full max-w-[430px] bg-white min-h-[100dvh] shadow-2xl relative flex flex-col overflow-hidden">
        <FloatingNav view={view} onNavigate={setView} expanded={navExpanded} setExpanded={setNavExpanded} />
        {/* Background Glows */}
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[20%] left-[-10%] w-80 h-80 bg-cyan-50/40 rounded-full blur-3xl pointer-events-none" />
        
        {/* Mobile Header */}
        <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-2xl border-b border-slate-100/50 px-5 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setView('daily')}>
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-200 group-hover:scale-105 transition-transform">
              <Zap className="w-6 h-6 fill-white text-white" />
            </div>
            <div>
              <span className="font-black text-xl tracking-tight text-slate-900 block leading-none">智慧学习</span>
              <span className="text-[9px] font-black text-indigo-500 uppercase tracking-widest mt-1 block">Smart Learning Platform</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2.5 hover:bg-slate-50 rounded-2xl transition-all active:scale-90">
              <Search className="w-5 h-5 text-slate-400" />
            </button>
            <button 
              onClick={() => setIsChatOpen(true)}
              className="p-2.5 hover:bg-slate-50 rounded-2xl transition-all active:scale-90 relative"
            >
              <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white animate-pulse" />
              <MessageSquare className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className={cn("flex-1 overflow-y-auto px-5 py-6 space-y-8 relative z-10", isMainTab ? "pb-28" : "pb-6")}>
          <AnimatePresence mode="wait">
            {view === 'home' ? (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Tab Switcher */}
                <div className="bg-slate-100/50 backdrop-blur-md p-1.5 rounded-[2rem] flex relative border border-slate-200/50">
                  <motion.div 
                    className="absolute inset-1.5 bg-white rounded-[1.5rem] z-0 shadow-md shadow-slate-200/50"
                    animate={{ x: activeTab === 'daily' ? 0 : '100%' }}
                    style={{ width: 'calc(50% - 4px)' }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                  <button 
                    onClick={() => setActiveTab('daily')}
                    className={cn(
                      "flex-1 py-3.5 text-sm font-black rounded-2xl z-10 transition-all duration-300",
                      activeTab === 'daily' ? "text-indigo-600" : "text-slate-500"
                    )}
                  >
                    每日学习
                  </button>
                  <button 
                    onClick={() => setActiveTab('topic')}
                    className={cn(
                      "flex-1 py-3.5 text-sm font-black rounded-2xl z-10 transition-all duration-300",
                      activeTab === 'topic' ? "text-indigo-600" : "text-slate-500"
                    )}
                  >
                    专题突破
                  </button>
                </div>

                {activeTab === 'daily' ? (
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <h3 className="font-black text-lg text-slate-900 px-1">今日推荐</h3>
                      <div className="h-[320px] overflow-y-auto pr-2 custom-scrollbar">
                        <TimelineView items={mockDailyContents} onSelect={(item) => navigateTo('study', item)} />
                      </div>
                    </div>
                    
                    {/* Cards Section */}
                    <div className="space-y-4">
                      <h3 className="font-black text-lg text-slate-900 px-1">学习工具</h3>
                      <div className="grid grid-cols-1 gap-4">
                        <button onClick={() => setView('blueprint')} className="group bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-100/50 hover:border-indigo-100 transition-all text-left">
                          <div className="flex items-center gap-5">
                            <div className="p-4 bg-indigo-50 rounded-3xl group-hover:scale-110 transition-transform"><Network className="w-7 h-7 text-indigo-600" /></div>
                            <div className="flex-1">
                              <h4 className="font-black text-slate-900 text-lg">知识图谱</h4>
                              <p className="text-xs text-slate-500 mt-1">系统化掌握公考知识体系</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                          </div>
                        </button>
                        
                        <button onClick={() => setView('wrong')} className="group bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-rose-100/50 hover:border-rose-100 transition-all text-left">
                          <div className="flex items-center gap-5">
                            <div className="p-4 bg-rose-50 rounded-3xl group-hover:scale-110 transition-transform"><AlertCircle className="w-7 h-7 text-rose-600" /></div>
                            <div className="flex-1">
                              <h4 className="font-black text-slate-900 text-lg">智能错题</h4>
                              <p className="text-xs text-slate-500 mt-1">精准打击薄弱环节</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-rose-600 group-hover:translate-x-1 transition-all" />
                          </div>
                        </button>

                        <button onClick={() => setView('report')} className="group bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-emerald-100/50 hover:border-emerald-100 transition-all text-left">
                          <div className="flex items-center gap-5">
                            <div className="p-4 bg-emerald-50 rounded-3xl group-hover:scale-110 transition-transform"><BarChart3 className="w-7 h-7 text-emerald-600" /></div>
                            <div className="flex-1">
                              <h4 className="font-black text-slate-900 text-lg">学习报告</h4>
                              <p className="text-xs text-slate-500 mt-1">多维度分析学习成效</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                    <TopicLearnerView onStudy={(item) => navigateTo('study', item)} onPractice={(item) => navigateTo('practice', item)} />
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key={view}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {view === 'report' && <LearningReportView onBack={() => setView('home')} />}
                {view === 'blueprint' && <KnowledgeBlueprintView onBack={() => setView('home')} />}
                {view === 'wrong' && <WrongQuestionView onBack={() => setView('home')} />}
                {view === 'study' && <DailyLearnerDetailView item={selectedItem} onBack={() => setView('home')} onStudy={(item) => navigateTo('study', item)} onPractice={(item) => navigateTo('practice', item)} onInterview={(item) => navigateTo('interview', item)} />}
                {view === 'practice' && <PracticePageView item={selectedItem} onBack={() => setView('study')} mode={practiceMode} />}
                {view === 'interview' && <InterviewPageView item={selectedItem} onBack={() => setView('study')} />}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Floating AI IP Character */}
        <div className={cn("absolute right-4 z-40 group transition-all duration-300", isMainTab ? "bottom-24" : "bottom-6")}>
          <div className="relative">
            <motion.button 
              onClick={() => setIsChatOpen(true)}
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl shadow-indigo-200/50 border-4 border-indigo-50 overflow-hidden focus:outline-none focus:ring-4 focus:ring-indigo-500/30"
            >
              <img 
                src="https://api.dicebear.com/7.x/bottts/svg?seed=Mimi&backgroundColor=c0aede&eyes=bulging,dizzy,eva,frame1,frame2,glow,happy,hearts,round,roundFrame01,roundFrame02,sensor,shade01&mouth=bite,diagram,grill01,grill02,grill03,smile01,smile02,square01,square02" 
                alt="AI Assistant" 
                className="w-full h-full object-cover scale-110"
                referrerPolicy="no-referrer"
              />
            </motion.button>
            <div className="absolute -top-12 right-0 bg-indigo-600 text-white px-4 py-2 rounded-2xl rounded-br-none shadow-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              有什么问题问我哦！
            </div>
          </div>
        </div>

        {/* Bottom Navigation Bar */}
        <AnimatePresence>
          {false && (
            <motion.nav 
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-100 pb-safe z-30"
            >
              <div className="flex justify-around items-center px-2 py-3">
                {[
                  { id: 'daily', label: '学习', icon: BookOpen },
                  { id: 'blueprint', label: '图谱', icon: Network },
                  { id: 'wrong', label: '错题', icon: AlertCircle },
                  { id: 'report', label: '报告', icon: BarChart3 },
                ].map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setView(tab.id as any)}
                      className="flex flex-col items-center gap-1 p-2 w-16"
                    >
                      <div className={cn(
                        "p-1.5 rounded-xl transition-all duration-300",
                        isActive ? "bg-indigo-100 text-indigo-600" : "text-slate-400 hover:text-slate-600"
                      )}>
                        <tab.icon className={cn("w-5 h-5", isActive && "fill-indigo-100")} />
                      </div>
                      <span className={cn(
                        "text-[10px] font-bold transition-colors",
                        isActive ? "text-indigo-600" : "text-slate-400"
                      )}>
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Chat Modal */}
        <ChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      </div>
    </div>
  );
};

const StudyPageView = ({ item, onBack, onPractice }: { item: any, onBack: () => void, onPractice: (item: any, mode: 'written' | 'interview') => void }) => {
  if (!item) return null;
  const [isCompleted, setIsCompleted] = useState(item.isCompleted || false);

  return (
    <div className="flex flex-col bg-white min-h-screen -mx-5 -mt-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-indigo-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-80 h-80 bg-cyan-50/30 rounded-full blur-3xl pointer-events-none" />

      {/* Sticky Header */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-100/50 px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-slate-200 transition-all active:scale-90">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h2 className="text-lg font-black text-slate-900 tracking-tight">学习中心</h2>
        </div>
        <div className="flex gap-2">
          <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Share2 className="w-5 h-5" /></button>
          <button className="p-2 text-slate-400 hover:text-rose-600 transition-colors"><Bookmark className="w-5 h-5" /></button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-48">
        {/* 1. Video at the Top */}
        <div className="aspect-video bg-slate-900 relative overflow-hidden group">
          <img src={`https://picsum.photos/seed/${item.id || 'study'}/800/450`} alt="Video Thumbnail" className="absolute inset-0 w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30 hover:scale-110 transition-transform cursor-pointer shadow-2xl">
              <Play className="w-6 h-6 text-white fill-white ml-1" />
            </div>
          </div>
          <div className="absolute bottom-4 left-6 right-6 flex justify-between items-center">
            <span className="text-white/90 text-[10px] font-black uppercase tracking-widest bg-black/20 backdrop-blur-md px-2 py-1 rounded">Video Lesson</span>
            <span className="text-white/70 text-[10px] font-mono">12:45</span>
          </div>
        </div>

        <div className="px-5 py-8 space-y-8 relative z-10">
          {/* 2. Title & Metadata */}
          <div className="space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h1 className="text-2xl font-black text-slate-900 leading-tight tracking-tight flex-1">{item.title || item.name}</h1>
              {isCompleted && (
                <div className="shrink-0 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black border border-emerald-100 flex items-center gap-1 shadow-sm">
                  <CheckCircle2 className="w-3 h-3" /> 已完成
                </div>
              )}
            </div>
            <div className="flex items-center gap-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
              <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {item.date || '2024-03-10'}</span>
              <span className="flex items-center gap-1.5"><BookOpen className="w-3 h-3" /> {item.source || '专题学习'}</span>
            </div>
          </div>

          {/* 3. Audio Bar below Title */}
          <div className="bg-gradient-to-r from-indigo-600 to-violet-700 p-4 rounded-2xl shadow-lg shadow-indigo-100 flex items-center gap-4">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20 shrink-0">
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-black text-indigo-100 uppercase tracking-widest mb-1">音频讲解模式</div>
              <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white w-1/3" />
              </div>
            </div>
            <div className="text-[10px] font-mono text-white/70 shrink-0">03:45 / 10:00</div>
          </div>

          {/* AI Summary */}
          <div className="p-6 bg-indigo-50/50 rounded-3xl border border-indigo-100/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Sparkles className="w-12 h-12 text-indigo-600" />
            </div>
            <h4 className="font-black text-indigo-600 mb-3 flex items-center gap-2 text-xs uppercase tracking-widest">
              <Zap className="w-4 h-4" /> AI 核心要点提炼
            </h4>
            <p className="text-sm text-indigo-900/70 font-medium leading-relaxed">
              {item.summary || '1. 掌握核心政策导向与理论内涵；2. 理解相关知识点在实际工作中的应用；3. 关注历年真题中的高频考查方式。'}
            </p>
          </div>

          {/* 4. Text Content at the Bottom */}
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              {item.content || item.description || '这里是详细的学习内容展示区域。系统将根据公考知识图谱自动关联相关背景知识，并提供AI辅助理解。'}
            </p>
            <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent my-10" />
            <p className="text-slate-500 leading-relaxed text-base italic">
              深入研究表明，在当前的公考趋势下，不仅要求考生具备扎实的理论基础，更强调对实际问题的分析与解决能力。通过系统的知识图谱映射与针对性训练，能够有效提升备考效率。
            </p>
          </div>
        </div>
      </div>

      {/* Integrated Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white/80 backdrop-blur-2xl border-t border-slate-100 z-50 flex flex-col gap-3">
        <div className="flex gap-3">
          <button 
            onClick={() => onPractice(item, 'written')}
            className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-200 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <PenTool className="w-5 h-5" /> 笔试实战
          </button>
          <button 
            onClick={() => onPractice(item, 'interview')}
            className="flex-1 py-4 bg-white border-2 border-slate-100 rounded-2xl font-black text-slate-700 hover:bg-slate-50 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <Mic className="w-5 h-5 text-indigo-600" /> AI 面试
          </button>
        </div>
        {!isCompleted && (
          <button 
            onClick={() => setIsCompleted(true)}
            className="w-full py-3 bg-emerald-50 text-emerald-600 rounded-xl font-black text-[10px] uppercase tracking-widest border border-emerald-100 hover:bg-emerald-100 transition-all flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-3 h-3" /> 标记学习完成
          </button>
        )}
      </div>
    </div>
  );
};

const PracticePageView = ({ item, onBack, mode = 'written' }: { item: any, onBack: () => void, mode?: 'written' | 'interview' }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const questions = mockQuestions.filter(q => q.type === mode);

  if (questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center space-y-6">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
          <AlertCircle className="w-10 h-10 text-slate-300" />
        </div>
        <h3 className="text-xl font-bold text-slate-900">暂无相关练习题</h3>
        <p className="text-slate-500">该内容的{mode === 'written' ? '笔试' : '面试'}练习题库正在建设中...</p>
        <button onClick={onBack} className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold">返回学习</button>
      </div>
    );
  }

  const currentQ = questions[currentIdx];

  return (
    <div className="space-y-8 pb-32 bg-white min-h-screen -mx-5 -mt-6 px-5 pt-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-slate-200 transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h2 className="text-xl font-bold text-slate-900">{mode === 'written' ? '笔试专项' : '面试专项'}</h2>
        </div>
        <div className="text-indigo-600 font-mono font-bold">{currentIdx + 1} / {questions.length}</div>
      </div>

      <div className="space-y-8">
        <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 min-h-[200px] flex flex-col justify-center shadow-inner relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <span className={cn(
              "text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest",
              currentQ.difficulty === 'easy' ? "bg-emerald-100 text-emerald-600" : (currentQ.difficulty === 'medium' ? "bg-amber-100 text-amber-600" : "bg-rose-100 text-rose-600")
            )}>
              {currentQ.difficulty}
            </span>
          </div>
          <div className="text-xs font-bold text-indigo-600 uppercase mb-4 tracking-widest">QUESTION</div>
          <h3 className="text-xl font-bold text-slate-900 leading-relaxed">{currentQ.content}</h3>
        </div>

        {mode === 'written' ? (
          <div className="space-y-3">
            {currentQ.options?.map((opt, i) => (
              <button 
                key={i}
                onClick={() => setShowAnswer(true)}
                className={cn(
                  "w-full p-5 rounded-2xl text-left text-sm font-medium transition-all border",
                  showAnswer && opt === currentQ.answer 
                    ? "bg-emerald-50 border-emerald-500 text-emerald-700" 
                    : (showAnswer && opt !== currentQ.answer ? "bg-white border-slate-100 opacity-50" : "bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50")
                )}
              >
                <span className="inline-block w-6 text-slate-400">{String.fromCharCode(65 + i)}.</span>
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {!showAnswer ? (
              <div className="p-8 bg-indigo-50/50 border border-dashed border-indigo-200 rounded-[2rem] text-center">
                <p className="text-slate-500 text-sm mb-6">思考一下如何回答，然后查看参考答案。</p>
                <button 
                  onClick={() => setShowAnswer(true)}
                  className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100"
                >
                  查看参考答案
                </button>
              </div>
            ) : (
              <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-[2rem]">
                <div className="text-xs font-bold text-emerald-600 uppercase mb-4 tracking-widest">参考答案</div>
                <p className="text-slate-700 leading-relaxed">{currentQ.answer}</p>
              </div>
            )}
          </div>
        )}

        <AnimatePresence>
          {showAnswer && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-3xl">
                <div className="text-xs font-bold text-indigo-600 uppercase mb-2">解析</div>
                <p className="text-sm text-slate-600 leading-relaxed">{currentQ.explanation}</p>
              </div>
              <button 
                onClick={() => {
                  if (currentIdx < questions.length - 1) {
                    setCurrentIdx(prev => prev + 1);
                    setShowAnswer(false);
                  } else {
                    onBack();
                  }
                }}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 active:scale-95 transition-transform"
              >
                {currentIdx < questions.length - 1 ? '下一题' : '完成练习'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const InterviewPageView = ({ item, onBack }: { item: any, onBack: () => void }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const questions = [
    { content: "如何看待当前国际局势下的多边主义发展？", answer: "多边主义是应对全球性挑战的关键。当前国际局势复杂多变，单边主义抬头，多边主义面临挑战。我们需要坚定维护以联合国为核心的国际体系，推动构建人类命运共同体。", explanation: "此题考察对国际关系和多边主义的理解，重点在于强调合作与共同体意识。" },
    { content: "谈谈你对数字经济在推动高质量发展中的作用的理解。", answer: "数字经济是高质量发展的新引擎。它通过数字化转型提升传统产业效率，培育新产业、新业态、新模式，为经济增长注入新动能。同时，数字经济也促进了资源优化配置，提升了公共服务水平。", explanation: "此题考察对数字经济和高质量发展的理解，重点在于强调创新驱动和产业升级。" }
  ];
  const currentQ = questions[currentIdx];

  return (
    <div className="flex flex-col bg-white min-h-screen -mx-5 -mt-6 relative overflow-hidden">
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-100/50 px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-slate-200 transition-all active:scale-90">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h2 className="text-lg font-black text-slate-900 tracking-tight">AI 时政面试</h2>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 min-h-[200px] flex flex-col justify-center shadow-inner relative">
          <div className="text-xs font-bold text-indigo-600 uppercase mb-4 tracking-widest">面试题 {currentIdx + 1}</div>
          <h3 className="text-xl font-bold text-slate-900 leading-relaxed">{currentQ.content}</h3>
        </div>
        {!showAnswer ? (
          <div className="p-8 bg-indigo-50/50 border border-dashed border-indigo-200 rounded-[2rem] text-center">
            <p className="text-slate-500 text-sm mb-6">请思考回答，然后查看参考答案。</p>
            <button onClick={() => setShowAnswer(true)} className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100">查看参考答案</button>
          </div>
        ) : (
          <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-[2rem]">
            <div className="text-xs font-bold text-emerald-600 uppercase mb-4 tracking-widest">参考答案</div>
            <p className="text-slate-700 leading-relaxed">{currentQ.answer}</p>
            <div className="text-xs font-bold text-indigo-600 uppercase mt-6 mb-2 tracking-widest">解析</div>
            <p className="text-sm text-slate-600 leading-relaxed">{currentQ.explanation}</p>
          </div>
        )}
        {showAnswer && (
          <button 
            onClick={() => {
              if (currentIdx < questions.length - 1) {
                setCurrentIdx(prev => prev + 1);
                setShowAnswer(false);
              } else {
                onBack();
              }
            }}
            className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100"
          >
            {currentIdx < questions.length - 1 ? '下一题' : '完成练习'}
          </button>
        )}
      </div>
    </div>
  );
};

const LearningReportView = ({ onBack }: { onBack: () => void }) => {
  const data = [
    { name: '3.4', time: 30, accuracy: 85 },
    { name: '3.5', time: 45, accuracy: 90 },
    { name: '3.6', time: 20, accuracy: 75 },
    { name: '3.7', time: 60, accuracy: 95 },
    { name: '3.8', time: 40, accuracy: 88 },
    { name: '3.9', time: 55, accuracy: 92 },
    { name: '3.10', time: 45, accuracy: 90 },
  ];

  return (
    <div className="space-y-8 pb-32 bg-white min-h-screen -mx-5 -mt-6 px-5 pt-6">
      <div className="flex items-center gap-4 sticky top-0 bg-white z-10 py-4">
        <button onClick={onBack} className="p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-slate-200 transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold text-slate-900">学习报告</h2>
      </div>

      <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">学习时长趋势</h3>
          <div className="text-indigo-600 font-bold text-xl">4.5h <span className="text-[10px] text-slate-400">本周累计</span></div>
        </div>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #E2E8F0', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}
                itemStyle={{ color: '#4F46E5' }}
              />
              <Line type="monotone" dataKey="time" stroke="#4F46E5" strokeWidth={5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          { label: '累计学习', value: '128', unit: '天', icon: Calendar, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: '掌握知识点', value: '42', unit: '个', icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: '练习题目', value: '1.2k', unit: '道', icon: FileText, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: '平均正确率', value: '88', unit: '%', icon: CheckCircle2, color: 'text-rose-600', bg: 'bg-rose-50' },
        ].map(item => (
          <div key={item.label} className={cn("p-6 rounded-[2rem] border border-slate-100 shadow-sm", item.bg)}>
            <item.icon className={cn("w-6 h-6 mb-4", item.color)} />
            <div className="text-2xl font-bold text-slate-900">{item.value} <span className="text-xs font-normal text-slate-500">{item.unit}</span></div>
            <div className="text-[10px] text-slate-400 uppercase font-bold mt-2 tracking-wider">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">各科能力雷达</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
              { subject: '常识判断', score: 85 },
              { subject: '言语理解', score: 72 },
              { subject: '数量关系', score: 60 },
              { subject: '判断推理', score: 90 },
              { subject: '资料分析', score: 88 },
            ]}>
              <PolarGrid stroke="#E2E8F0" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748B', fontSize: 12, fontWeight: 700 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="能力" dataKey="score" stroke="#4F46E5" fill="#4F46E5" fillOpacity={0.6} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-[2.5rem] shadow-xl shadow-indigo-100 relative overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl" />
        <h3 className="font-bold text-xl mb-3">智能学习建议</h3>
        <p className="text-indigo-50 text-sm leading-relaxed opacity-95">
          根据你的数据分析，你在“常识判断”和“判断推理”模块的正确率较高，但在“数量关系”上耗时较长且正确率波动较大。建议增加“数学运算”专题的复习频率，并利用错题本进行针对性突破，掌握速算技巧。
        </p>
      </div>
    </div>
  );
};

const KnowledgeBlueprintView = ({ onBack }: { onBack: () => void }) => {
  const [selectedSubject, setSelectedSubject] = useState<string | 'all'>('all');
  const [selectedPoint, setSelectedPoint] = useState<KnowledgePoint | null>(null);
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['kp_root'])); // Root expanded by default
  const svgRef = useRef<SVGSVGElement>(null);

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedNodes(newExpanded);
  };

  const getSubjectMastery = (subjectId: string) => {
    const points = mockKnowledgePoints.filter(kp => kp.subjectId === subjectId);
    if (points.length === 0) return 0;
    return Math.round(points.reduce((acc, curr) => acc + curr.progress, 0) / points.length);
  };

  // Professional Learning Advice
  const getAdvice = () => {
    const subject = selectedSubject === 'all' ? { name: '全量知识' } : mockSubjects.find(s => s.id === selectedSubject);
    const pointsToCalc = selectedSubject === 'all' ? mockKnowledgePoints : mockKnowledgePoints.filter(kp => kp.subjectId === selectedSubject);
    const avgProgress = pointsToCalc.reduce((acc, curr) => acc + curr.progress, 0) / (pointsToCalc.length || 1);
    
    if (selectedSubject === 'all') {
      return (
        <div className="space-y-3">
          <p><strong>【全局学情诊断】</strong> 您的整体知识掌握度为 <span className="text-indigo-600 font-bold">{Math.round(avgProgress)}%</span>。目前处于知识体系构建的中期阶段。基础模块（如常识判断）已初具规模，但在逻辑推理等高阶模块存在断层。</p>
          <p><strong>【深度分析】</strong> 数据显示，您在记忆类考点上表现优异，但在需要多步推导和综合应用的题型上耗时较长且正确率不稳定。这表明知识点之间的关联尚未完全打通，存在“孤岛效应”。</p>
          <p><strong>【专项建议】</strong> 
            <br/>1. <strong>强化网络</strong>：利用知识图谱，每天复习时有意识地将新学知识与已掌握知识建立联系。
            <br/>2. <strong>错题溯源</strong>：做错题时，不要只看解析，要顺着图谱找到对应的薄弱根节点进行二次学习。
            <br/>3. <strong>限时训练</strong>：针对已掌握的模块，开始进行限时交叉训练，提升知识提取速度。
          </p>
        </div>
      );
    }

    if (avgProgress < 30) {
      return (
        <div className="space-y-3">
          <p><strong>【模块诊断：{subject?.name}】</strong> 当前掌握度 <span className="text-rose-600 font-bold">{Math.round(avgProgress)}%</span>。该模块处于起步阶段，基础概念尚未牢固。</p>
          <p><strong>【深度分析】</strong> 核心考点存在大面积盲区。此时盲目刷题会导致严重的挫败感，且无法形成有效的解题肌肉记忆。</p>
          <p><strong>【专项建议】</strong> 
            <br/>1. <strong>回归教材</strong>：暂停题海战术，花3-5天时间系统性观看精讲视频或研读教材。
            <br/>2. <strong>搭建框架</strong>：按照图谱层级，先掌握二级主干节点，再逐步填充三级细节节点。
            <br/>3. <strong>例题拆解</strong>：每天精做5道典型例题，重在理解解题步骤和考点映射，而非追求数量。
          </p>
        </div>
      );
    } else if (avgProgress < 70) {
      return (
        <div className="space-y-3">
          <p><strong>【模块诊断：{subject?.name}】</strong> 当前掌握度 <span className="text-amber-600 font-bold">{Math.round(avgProgress)}%</span>。该模块处于进阶突破期，已具备一定的基础解题能力。</p>
          <p><strong>【深度分析】</strong> 常见题型能够应对，但在遇到变形题、综合题或陷阱题时容易失分。知识掌握的颗粒度还不够细致，存在模棱两可的盲区。</p>
          <p><strong>【专项建议】</strong> 
            <br/>1. <strong>精准扫盲</strong>：重点关注图谱中显示为灰色的未掌握节点，进行定向突破。
            <br/>2. <strong>错题重刷</strong>：将该模块的错题导出，进行“间隔重复”练习，提炼易错陷阱。
            <br/>3. <strong>总结套路</strong>：尝试为每类题型总结1-2种通用的解题模型或口诀，提高解题稳定性。
          </p>
        </div>
      );
    } else {
      return (
        <div className="space-y-3">
          <p><strong>【模块诊断：{subject?.name}】</strong> 当前掌握度 <span className="text-emerald-600 font-bold">{Math.round(avgProgress)}%</span>。该模块已达到优秀水平，具备较强的实战能力。</p>
          <p><strong>【深度分析】</strong> 知识体系已基本闭环，解题速度和准确率双高。当前的重点是防遗忘和攻克压轴难题，以拉开与竞争者的差距。</p>
          <p><strong>【专项建议】</strong> 
            <br/>1. <strong>保持手感</strong>：每天安排10-15分钟进行该模块的混合抽测，维持神经元的活跃度。
            <br/>2. <strong>挑战极限</strong>：刻意练习历年真题中的压轴题和争议题，锻炼极端情况下的破题思维。
            <br/>3. <strong>输出倒逼</strong>：尝试向他人（或AI）讲解该模块的核心难点，通过“费曼技巧”检验是否达到融会贯通的境界。
          </p>
        </div>
      );
    }
  };

  // D3 Force Graph Logic
  useEffect(() => {
    if (!svgRef.current) return;

    const width = svgRef.current.clientWidth || 600;
    const height = svgRef.current.clientHeight || 400;

    // Filter nodes based on selected subject and expanded state
    let nodesData = mockKnowledgePoints.filter(kp => {
      if (selectedSubject !== 'all' && kp.subjectId !== selectedSubject && kp.id !== 'kp_root') {
        return false;
      }
      if (kp.level === 1) return true;
      if (kp.level === 2) return true;
      if (kp.parentId && expandedNodes.has(kp.parentId)) return true;
      return false;
    });

    const linksData: any[] = [];
    nodesData.forEach(node => {
      if (node.parentId && nodesData.some(n => n.id === node.parentId)) {
        linksData.push({ source: node.parentId, target: node.id });
      }
    });

    const nodes = nodesData.map(d => ({ ...d }));
    const links = linksData.map(d => ({ ...d }));

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // Add gradients
    const defs = svg.append("defs");
    
    const rootGrad = defs.append("linearGradient").attr("id", "root-gradient").attr("x1", "0%").attr("y1", "0%").attr("x2", "100%").attr("y2", "100%");
    rootGrad.append("stop").attr("offset", "0%").attr("stop-color", "#9333ea");
    rootGrad.append("stop").attr("offset", "100%").attr("stop-color", "#4f46e5");

    const masteredGrad = defs.append("linearGradient").attr("id", "mastered-gradient").attr("x1", "0%").attr("y1", "0%").attr("x2", "100%").attr("y2", "100%");
    masteredGrad.append("stop").attr("offset", "0%").attr("stop-color", "#34d399");
    masteredGrad.append("stop").attr("offset", "100%").attr("stop-color", "#10b981");

    const learningGrad = defs.append("linearGradient").attr("id", "learning-gradient").attr("x1", "0%").attr("y1", "0%").attr("x2", "100%").attr("y2", "100%");
    learningGrad.append("stop").attr("offset", "0%").attr("stop-color", "#60a5fa");
    learningGrad.append("stop").attr("offset", "100%").attr("stop-color", "#6366f1");

    const g = svg.append("g");

    const zoom = d3.zoom()
      .scaleExtent([0.5, 3])
      .on("zoom", (e) => {
        g.attr("transform", e.transform);
      });

    svg.call(zoom as any);

    const simulation = d3.forceSimulation(nodes as any)
      .force("link", d3.forceLink(links).id((d: any) => d.id).distance((d: any) => d.target.level === 2 ? 150 : 100))
      .force("charge", d3.forceManyBody().strength(-600))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide().radius((d: any) => (d.level === 1 ? 60 : d.level === 2 ? 50 : 40) + 15));

    // Use path for curved links
    const link = g.append("g")
      .selectAll("path")
      .data(links)
      .join("path")
      .attr("fill", "none")
      .attr("stroke", (d: any) => {
        const target = d.target as any;
        return target.progress === 100 ? 'rgba(52, 211, 153, 0.6)' : (target.progress > 0 ? 'rgba(129, 140, 248, 0.6)' : 'rgba(226, 232, 240, 0.8)');
      })
      .attr("stroke-width", (d: any) => (d.target as any).level === 2 ? 3 : 1.5)
      .attr("stroke-dasharray", (d: any) => (d.target as any).progress === 0 ? "4 4" : "none");

    const node = g.append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .attr("cursor", "pointer")
      .on("click", (event, d: any) => {
        // Prevent triggering if dragging
        if (event.defaultPrevented) return;
        
        const hasChildren = mockKnowledgePoints.some(kp => kp.parentId === d.id);
        if (hasChildren) {
          toggleExpand(d.id);
        }
        setSelectedPoint(d);
      })
      .call(d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended) as any);

    // Node outer glow (for mastered/learning)
    node.filter((d: any) => d.progress > 0 || d.level === 1)
      .append("circle")
      .attr("r", (d: any) => (d.level === 1 ? 55 : d.level === 2 ? 45 : 35))
      .attr("fill", "none")
      .attr("stroke", (d: any) => d.progress === 100 ? "rgba(52, 211, 153, 0.3)" : "rgba(99, 102, 241, 0.3)")
      .attr("stroke-width", 6)
      .style("filter", "blur(4px)");

    // Node circles
    node.append("circle")
      .attr("r", (d: any) => d.level === 1 ? 50 : d.level === 2 ? 40 : 30)
      .attr("fill", (d: any) => {
        if (d.level === 1) return "url(#root-gradient)";
        if (d.progress === 100) return "url(#mastered-gradient)";
        if (d.progress > 0) return "url(#learning-gradient)";
        return "#f8fafc";
      })
      .attr("stroke", (d: any) => {
        if (d.level === 1) return "#fff";
        if (d.progress === 100) return "#fff";
        if (d.progress > 0) return "#fff";
        return "#cbd5e1";
      })
      .attr("stroke-width", 2)
      .style("filter", (d: any) => (d.level === 1 || d.progress > 0) ? "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))" : "none")
      .on("mouseover", function() {
        d3.select(this).transition().duration(200).attr("stroke-width", 4);
      })
      .on("mouseout", function() {
        d3.select(this).transition().duration(200).attr("stroke-width", 2);
      });

    // Node text
    node.append("text")
      .text((d: any) => d.name)
      .attr("text-anchor", "middle")
      .attr("dy", (d: any) => d.level === 1 ? 0 : -6)
      .attr("fill", (d: any) => (d.level === 1 || d.progress > 0) ? "#fff" : "#334155")
      .attr("font-size", (d: any) => d.level === 1 ? "15px" : d.level === 2 ? "13px" : "11px")
      .attr("font-weight", "600")
      .style("pointer-events", "none");

    // Progress text
    node.filter((d: any) => d.level !== 1)
      .append("text")
      .text((d: any) => `${d.progress}%`)
      .attr("text-anchor", "middle")
      .attr("dy", 12)
      .attr("fill", (d: any) => d.progress > 0 ? "rgba(255,255,255,0.9)" : "#64748b")
      .attr("font-size", "10px")
      .attr("font-family", "monospace")
      .attr("font-weight", "500")
      .style("pointer-events", "none");

    // Expand icon
    const expandableNodes = node.filter((d: any) => {
      return mockKnowledgePoints.some(kp => kp.parentId === d.id);
    });

    const iconGroup = expandableNodes.append("g")
      .attr("transform", (d: any) => {
        const r = d.level === 1 ? 50 : d.level === 2 ? 40 : 30;
        return `translate(${r * 0.7}, ${r * 0.7})`;
      })
      .style("pointer-events", "none");

    iconGroup.append("circle")
      .attr("r", 9)
      .attr("fill", "#fff")
      .attr("stroke", (d: any) => d.progress > 0 ? "#818cf8" : "#cbd5e1")
      .attr("stroke-width", 1.5)
      .style("filter", "drop-shadow(0 2px 4px rgba(0,0,0,0.1))");

    iconGroup.append("text")
      .text((d: any) => expandedNodes.has(d.id) ? "-" : "+")
      .attr("text-anchor", "middle")
      .attr("dy", 4)
      .attr("fill", (d: any) => d.progress > 0 ? "#4f46e5" : "#64748b")
      .attr("font-size", "14px")
      .attr("font-weight", "bold");

    simulation.on("tick", () => {
      link.attr("d", (d: any) => {
        const dx = d.target.x - d.source.x,
              dy = d.target.y - d.source.y,
              dr = Math.sqrt(dx * dx + dy * dy) * 1.5; // Curve radius
        return `M${d.source.x},${d.source.y}A${dr},${dr} 0 0,1 ${d.target.x},${d.target.y}`;
      });

      node
        .attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }

    return () => {
      simulation.stop();
    };
  }, [selectedSubject, expandedNodes]);

  return (
    <div className="space-y-6 pb-32 bg-slate-50 min-h-screen flex flex-col text-slate-800 -mx-5 -mt-6 px-5 pt-6">
      <div className="flex items-center justify-between sticky top-0 bg-slate-50 z-10 py-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 bg-white rounded-full text-slate-500 hover:bg-slate-100 transition-colors shadow-sm">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">知识图谱</h2>
            <div className="text-[10px] text-slate-500 mt-0.5">全景掌握学习进度</div>
          </div>
        </div>
      </div>

      {/* Mastery Legend */}
      <div className="px-5 flex justify-center gap-6">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-500 shadow-sm" />
          <span className="text-xs font-medium text-slate-600">已掌握</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 shadow-sm" />
          <span className="text-xs font-medium text-slate-600">学习中</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-slate-200 shadow-sm" />
          <span className="text-xs font-medium text-slate-600">未解锁</span>
        </div>
      </div>

      {/* Subject Filter */}
      <div className="px-5">
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          <button
            onClick={() => setSelectedSubject('all')}
            className={cn(
              "px-4 py-2.5 rounded-xl text-sm font-bold transition-all shrink-0 border flex flex-col items-center gap-1",
              selectedSubject === 'all' 
                ? "bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-500/20" 
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            )}
          >
            <span>综合概览</span>
            <span className={cn(
              "text-[10px] px-2 py-0.5 rounded-full font-medium",
              selectedSubject === 'all' ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
            )}>
              全局掌握度 {Math.round(mockKnowledgePoints.reduce((acc, curr) => acc + curr.progress, 0) / (mockKnowledgePoints.length || 1))}%
            </span>
          </button>
          {mockSubjects.map(subject => {
            const mastery = getSubjectMastery(subject.id);
            return (
              <button
                key={subject.id}
                onClick={() => setSelectedSubject(subject.id)}
                className={cn(
                  "px-4 py-2.5 rounded-xl text-sm font-bold transition-all shrink-0 border flex flex-col items-center gap-1",
                  selectedSubject === subject.id 
                    ? "bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-500/20" 
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                )}
              >
                <span>{subject.name}</span>
                <span className={cn(
                  "text-[10px] px-2 py-0.5 rounded-full font-medium",
                  selectedSubject === subject.id ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                )}>
                  掌握度 {mastery}%
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Technical Visualization Area */}
      <div className="relative overflow-hidden bg-white rounded-3xl border border-slate-200 mx-4 h-[450px] shadow-sm">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.04),transparent_80%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.15] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <svg ref={svgRef} className="w-full h-full cursor-grab active:cursor-grabbing relative z-10" />
        <div className="absolute bottom-3 right-3 flex gap-2 z-20">
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-slate-200 text-[10px] text-slate-500 shadow-sm flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-indigo-500" />
            <span className="font-medium">支持拖拽与缩放</span>
          </div>
        </div>
      </div>

      {/* AI Advice Section */}
      <div className="px-5">
        <motion.div 
          key={selectedSubject}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
              <Cpu className="w-5 h-5 text-indigo-600" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">AI 深度学习建议</h3>
          </div>
          <div className="text-sm text-slate-600 leading-relaxed">
            {getAdvice()}
          </div>
        </motion.div>
      </div>

      {/* Node Detail Overlay */}
      <AnimatePresence>
        {selectedPoint && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-x-0 bottom-0 bg-white p-6 rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-[110] border-t border-slate-100 max-w-[430px] mx-auto"
          >
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6 cursor-pointer" onClick={() => setSelectedPoint(null)} />
            
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded-md border",
                    selectedPoint.progress === 100 
                      ? "bg-emerald-50 text-emerald-600 border-emerald-200" 
                      : (selectedPoint.progress > 0 ? "bg-indigo-50 text-indigo-600 border-indigo-200" : "bg-slate-50 text-slate-500 border-slate-200")
                  )}>
                    {selectedPoint.progress === 100 ? '已掌握' : (selectedPoint.progress > 0 ? '学习中' : '未解锁')}
                  </span>
                  <span className="text-[10px] text-slate-400">层级: {selectedPoint.level}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">{selectedPoint.name}</h3>
              </div>
              <button onClick={() => setSelectedPoint(null)} className="p-2 bg-slate-50 rounded-full hover:bg-slate-100 transition-colors">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-slate-700">掌握程度</span>
                <span className="text-lg font-bold text-indigo-600">{selectedPoint.progress}%</span>
              </div>
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${selectedPoint.progress}%` }}
                  className="h-full bg-indigo-500 shadow-sm" 
                />
              </div>
            </div>

            <button 
              onClick={() => {
                setSelectedPoint(null);
                onBack(); // Or navigate to study view for this specific point
              }}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-colors shadow-lg shadow-indigo-200"
            >
              {selectedPoint.progress === 100 ? '复习该知识点' : '去学习'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const WrongQuestionView = ({ onBack }: { onBack: () => void }) => {
  const [filter, setFilter] = useState<string>('全部');
  const [selectedQuestion, setSelectedQuestion] = useState<any>(null);
  const [showResult, setShowResult] = useState(false);
  const [userAnswer, setUserAnswer] = useState<string | null>(null);
  const tags = ['全部', '易错', '经典', '重复', '相似'];

  const filteredQuestions = filter === '全部' 
    ? mockQuestions 
    : mockQuestions.filter(q => q.tags?.includes(filter));

  const handleAnswer = (option: string) => {
    setUserAnswer(option);
    setTimeout(() => setShowResult(true), 500);
  };

  const resetPractice = () => {
    setSelectedQuestion(null);
    setShowResult(false);
    setUserAnswer(null);
  };

  if (selectedQuestion) {
    return (
      <div className="bg-white min-h-screen -mx-5 -mt-6 px-5 pt-6 relative flex flex-col">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={resetPractice} className="p-2 bg-slate-100 rounded-full text-slate-600">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h2 className="text-xl font-black text-slate-900">错题重练</h2>
        </div>

        <div className="flex-1 space-y-8 pb-32">
          <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-2 py-0.5 bg-rose-100 text-rose-600 text-[10px] font-black rounded-md">易错题</span>
              <span className="text-[10px] text-slate-400 font-bold">ID: {selectedQuestion.id}</span>
            </div>
            <p className="text-lg font-bold text-slate-800 leading-relaxed">{selectedQuestion.content}</p>
          </div>

          {!showResult ? (
            <div className="space-y-4">
              {['A', 'B', 'C', 'D'].map((opt, idx) => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className={cn(
                    "w-full p-6 rounded-2xl border-2 text-left transition-all flex items-center gap-4 group",
                    userAnswer === opt ? "bg-indigo-50 border-indigo-600" : "bg-white border-slate-100 hover:border-indigo-200"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center font-black transition-all",
                    userAnswer === opt ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600"
                  )}>
                    {opt}
                  </div>
                  <span className="font-bold text-slate-700">选项内容示例 {idx + 1}</span>
                </button>
              ))}
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className={cn(
                "p-8 rounded-[2.5rem] border-2 flex flex-col items-center text-center gap-4",
                userAnswer === selectedQuestion.answer ? "bg-emerald-50 border-emerald-100 text-emerald-700" : "bg-rose-50 border-rose-100 text-rose-700"
              )}>
                <div className={cn(
                  "w-16 h-16 rounded-full flex items-center justify-center shadow-lg",
                  userAnswer === selectedQuestion.answer ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"
                )}>
                  {userAnswer === selectedQuestion.answer ? <CheckCircle2 className="w-8 h-8" /> : <X className="w-8 h-8" />}
                </div>
                <div>
                  <h3 className="text-2xl font-black mb-1">{userAnswer === selectedQuestion.answer ? '回答正确！' : '回答错误'}</h3>
                  <p className="text-sm opacity-80 font-bold">正确答案是 {selectedQuestion.answer}，你的选择是 {userAnswer}</p>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-4">
                <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  解析与考点
                </div>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  本题考查的是高质量发展的核心内涵。选项 {selectedQuestion.answer} 准确描述了新发展理念在实际工作中的应用。考生在练习时应注意区分“质的提升”与“量的增长”之间的辩证关系。
                </p>
              </div>

              <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-2xl border-t border-slate-100 flex gap-4">
                <button onClick={resetPractice} className="flex-1 py-5 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest">返回列表</button>
                <button onClick={() => { setUserAnswer(null); setShowResult(false); }} className="flex-1 py-5 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-100">下一题</button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-32 bg-white min-h-screen -mx-5 -mt-6 px-5 pt-6 relative">
      <div className="flex items-center gap-4 sticky top-0 bg-white z-10 py-4">
        <button onClick={onBack} className="p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-slate-200 transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">智能错题本</h2>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {tags.map(tag => (
          <button 
            key={tag}
            onClick={() => setFilter(tag)}
            className={cn(
              "px-6 py-2.5 rounded-full text-xs font-black whitespace-nowrap transition-all",
              filter === tag ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100" : "bg-slate-100 text-slate-500 border border-slate-200"
            )}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {tags.filter(t => t !== '全部').map(tag => (
          <div key={tag} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center">
            <span className="text-xs font-bold text-slate-600">{tag}</span>
            <span className="text-sm font-black text-indigo-600">{mockQuestions.filter(q => q.tags?.includes(tag)).length}</span>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        {filteredQuestions.map(q => (
          <div key={q.id} onClick={() => setSelectedQuestion(q)} className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 space-y-6 group hover:bg-slate-100 transition-all shadow-sm cursor-pointer">
            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                {q.tags?.map(tag => (
                  <span key={tag} className="text-[10px] font-bold px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full uppercase tracking-widest">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="text-[10px] text-rose-500 font-bold flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> 错误 2 次
              </span>
            </div>
            <h4 className="font-bold text-lg leading-relaxed text-slate-900">{q.content}</h4>
            
            <div className="space-y-4">
              <div className="p-5 bg-emerald-50 border border-emerald-100 rounded-2xl">
                <div className="text-[10px] font-bold text-emerald-600 uppercase mb-2 tracking-widest">正确答案</div>
                <div className="text-sm text-emerald-700 font-medium">{q.answer}</div>
              </div>
              <div className="p-5 bg-indigo-50 border border-indigo-100 rounded-2xl">
                <div className="text-[10px] font-bold text-indigo-600 uppercase mb-2 tracking-widest">解析</div>
                <div className="text-sm text-slate-600 leading-relaxed">{q.explanation}</div>
              </div>
            </div>
            
            <button 
              className="w-full py-4 bg-white hover:bg-slate-50 rounded-2xl text-xs font-bold text-indigo-600 transition-colors border border-slate-200 shadow-sm active:scale-[0.98]"
            >
              相似题巩固练习
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [role, setRole] = useState<Role>('learner');

  return (
    <div className="relative">
      {/* Role Switcher for Demo */}
      <div className="fixed bottom-6 right-6 z-[100] flex gap-2 bg-white/10 backdrop-blur-md p-1 rounded-full border border-white/10">
        <button 
          onClick={() => setRole('admin')}
          className={cn(
            "px-4 py-2 rounded-full text-xs font-bold transition-all",
            role === 'admin' ? "bg-white text-black" : "text-white hover:bg-white/5"
          )}
        >
          管理端
        </button>
        <button 
          onClick={() => setRole('learner')}
          className={cn(
            "px-4 py-2 rounded-full text-xs font-bold transition-all",
            role === 'learner' ? "bg-white text-black" : "text-white hover:bg-white/5"
          )}
        >
          学习端
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={role}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {role === 'admin' ? <AdminDashboard /> : <LearnerHome />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
