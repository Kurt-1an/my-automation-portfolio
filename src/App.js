import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  Workflow, 
  Brain, 
  Database, 
  Mail, 
  FileText, 
  Users, 
  Code, 
  Settings, 
  CheckCircle, 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail as MailIcon,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedProject, setExpandedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "AI Readiness Assessment Platform",
      description: "Dynamic system where employees complete AI quizzes via Typeform, receive personalized HTML score reports, and leadership accesses real-time dashboards to identify training gaps.",
      tech: ["n8n", "Typeform", "Airtable", "Google Sheets", "OpenAI"],
      impact: "Helped organizations identify AI adoption levels across teams with automated scoring and visualization"
    },
    {
      id: 2,
      title: "AI-Curated RSS Newsletter System",
      description: "Aggregated 50+ RSS feeds, filtered content by specialty using LLMs, and routed summaries to Google Docs for human review—streamlining Kajabi email content creation.",
      tech: ["n8n", "OpenAI", "Google Docs", "RSS Feeds"],
      impact: "Reduced manual content curation time by 70% while maintaining editorial quality"
    },
    {
      id: 3,
      title: "Parent-Focused RAG Chatbot",
      description: "Built a Supabase-powered chatbot that lets parents instantly query their child's school newsletters, reducing information overload with AI-powered search and summarization.",
      tech: ["Supabase", "Anthropic", "RAG", "n8n"],
      impact: "Solved information fatigue for busy parents by making school communications instantly searchable and digestible"
    },
    {
      id: 4,
      title: "Kajabi Ecosystem Management",
      description: "Full-stack setup including landing pages, courses, products, coupons, and automated email sequences—all managed within Kajabi for seamless client operations.",
      tech: ["Kajabi", "Email Automation", "Course Creation", "Marketing Funnels"],
      impact: "Enabled clients to launch and scale digital products with zero technical overhead"
    }
  ];

  const skills = [
    { name: "n8n", level: 95 },
    { name: "Typeform", level: 90 },
    { name: "Airtable", level: 85 },
    { name: "Kajabi", level: 85 },
    { name: "OpenAI/Anthropic", level: 80 },
    { name: "Google Workspace", level: 85 },
    { name: "Supabase", level: 75 },
    { name: "HTML Email", level: 80 },
    { name: "REST APIs", level: 75 },
    { name: "Git", level: 70 }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const SkillBar = ({ name, level }) => (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-gray-700">{name}</span>
        <span className="text-sm text-gray-500">{level}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );

  const ProjectCard = ({ project }) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
    >
      <div className="flex items-center mb-4">
        <Brain className="w-8 h-8 text-indigo-600 mr-3" />
        <h3 className="text-xl font-bold text-gray-800">{project.title}</h3>
      </div>
      <p className="text-gray-600 mb-4">{project.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((tech, index) => (
          <span key={index} className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-medium">
            {tech}
          </span>
        ))}
      </div>
      
      <div className="flex items-center text-green-600 text-sm mb-4">
        <CheckCircle className="w-4 h-4 mr-2" />
        <span>{project.impact}</span>
      </div>
      
      <button 
        onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
        className="flex items-center text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
      >
        {expandedProject === project.id ? (
          <>
            <ChevronUp className="w-4 h-4 mr-1" /> Show Less
          </>
        ) : (
          <>
            <ChevronDown className="w-4 h-4 mr-1" /> Learn More
          </>
        )}
      </button>
      
      <AnimatePresence>
        {expandedProject === project.id && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 pt-4 border-t border-gray-200"
          >
            <h4 className="font-semibold text-gray-800 mb-2">Technical Implementation:</h4>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Used n8n to orchestrate the entire workflow from data collection to dashboard generation</li>
              <li>Implemented custom code nodes for complex response processing and personalization</li>
              <li>Integrated AI models for content summarization and scoring logic</li>
              <li>Created dynamic dashboards using Airtable and Google Sheets formulas</li>
              <li>Designed responsive HTML email templates for score reports</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <Zap className="h-8 w-8 text-indigo-600" />
                <span className="ml-2 text-xl font-bold text-gray-800">Automation Architect</span>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                {['home', 'projects', 'skills', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                      activeSection === item
                        ? 'border-indigo-500 text-gray-900'
                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                    }`}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className="sm:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
              >
                {isMenuOpen ? (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="sm:hidden">
            <div className="pt-2 pb-3 space-y-1">
              {['home', 'projects', 'skills', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left ${
                    activeSection === item
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                  }`}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-r from-indigo-50 to-blue-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
                Building Intelligent <span className="text-indigo-600">Automations</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                I design and implement no-code/low-code systems that connect tools, automate workflows, and turn data into actionable insights.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row justify-center gap-4 mt-8"
            >
              <button
                onClick={() => scrollToSection('projects')}
                className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center"
              >
                View Projects <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 border-2 border-indigo-600 text-indigo-600 font-medium rounded-lg hover:bg-indigo-50 transition-colors flex items-center justify-center"
              >
                Get in Touch
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">My Recent Projects</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Solving real business problems with intelligent automation and thoughtful design
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-gray-100 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Technical Skills</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Expertise in building automation systems that connect tools and deliver value
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {skills.map((skill, index) => (
              <SkillBar key={index} name={skill.name} level={skill.level} />
            ))}
          </div>
          
          <div className="mt-12 p-6 bg-white rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">How I Work</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start">
                <Workflow className="w-6 h-6 text-indigo-600 mr-3 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">End-to-End Solutions</h4>
                  <p className="text-gray-600 text-sm">From research to deployment—I handle everything solo.</p>
                </div>
              </div>
              <div className="flex items-start">
                <Code className="w-6 h-6 text-indigo-600 mr-3 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">Smart Automation</h4>
                  <p className="text-gray-600 text-sm">I don't just connect tools—I build intelligence into workflows.</p>
                </div>
              </div>
              <div className="flex items-start">
                <Users className="w-6 h-6 text-indigo-600 mr-3 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">User-Centric Design</h4>
                  <p className="text-gray-600 text-sm">Every system is built with the end-user experience in mind.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Let's Work Together</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              I'm available for freelance projects, consulting, or contract automation work.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Get in Touch</h3>
                  <p className="text-gray-600 mb-6">
                    Whether you need help automating workflows, building custom solutions, or integrating AI into your processes—I'd love to hear about your project.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <MailIcon className="w-5 h-5 text-gray-500 mr-3" />
                      <span className="text-gray-700">Available for freelance opportunities</span>
                    </div>
                    <div className="flex items-center">
                      <Settings className="w-5 h-5 text-gray-500 mr-3" />
                      <span className="text-gray-700">Specializing in n8n, Typeform, Kajabi & AI integrations</span>
                    </div>
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-gray-500 mr-3" />
                      <span className="text-gray-700">Solo builder with end-to-end delivery capability</span>
                    </div>
                  </div>
                </div>
                
                <div className="md:w-1/2">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Connect With Me</h3>
                  <div className="flex space-x-4">
                    <a href="#" className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                      <Linkedin className="w-6 h-6 text-gray-600" />
                    </a>
                    <a href="#" className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                      <Github className="w-6 h-6 text-gray-600" />
                    </a>
                    <a href="#" className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                      <MailIcon className="w-6 h-6 text-gray-600" />
                    </a>
                  </div>
                  
                  <div className="mt-8 p-4 bg-indigo-50 rounded-lg">
                    <h4 className="font-semibold text-indigo-800 mb-2">Looking for:</h4>
                    <ul className="text-indigo-700 text-sm space-y-1">
                      <li>• Freelance automation projects</li>
                      <li>• No-code/low-code product development</li>
                      <li>• AI integration consulting</li>
                      <li>• Kajabi ecosystem management</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} Automation Architect. All rights reserved.
          </p>
          <p className="text-sm mt-2">
            Specializing in n8n, Typeform, Kajabi, and AI-powered automation systems
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;