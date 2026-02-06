import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ChevronDown, Mail, Github, Linkedin, Download, ExternalLink, Calendar, User, MessageSquare, BookOpen, Code, Coffee, Lightbulb, Heart, Star, ArrowRight, Menu, X, Plus, Edit, Trash2, Save } from 'lucide-react';
import AdminPanel from './components/AdminPanel';

// Navigation Component
function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isNotebook = location.pathname === '/notebook';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled || isNotebook 
        ? 'bg-black/90 backdrop-blur-md border-b border-gray-700/50 shadow-lg' 
        : 'bg-black/60 backdrop-blur-sm'
    }`}>
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-white hover:text-blue-400 transition-colors hover:scale-105 transform">
          Prabhat Kumar
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          <Link to="/" className="text-gray-200 hover:text-blue-400 transition-colors font-medium">Home</Link>
          <a href="/#about" className="text-gray-200 hover:text-blue-400 transition-colors font-medium">About</a>
          <a href="/#skills" className="text-gray-200 hover:text-blue-400 transition-colors font-medium">Skills</a>
          <a href="/#projects" className="text-gray-200 hover:text-blue-400 transition-colors font-medium">Projects</a>
          <Link to="/notebook" className="text-gray-200 hover:text-blue-400 transition-colors flex items-center gap-2 font-medium">
            <BookOpen size={16} />
            Digital Notebook
          </Link>
          <a href="/#contact" className="text-gray-200 hover:text-blue-400 transition-colors font-medium">Contact</a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-white hover:text-blue-400 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-md border-b border-gray-700/50 md:hidden shadow-lg">
            <div className="flex flex-col space-y-4 p-4">
              <Link to="/" className="text-gray-200 hover:text-blue-400 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <a href="/#about" className="text-gray-200 hover:text-blue-400 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="/#skills" className="text-gray-200 hover:text-blue-400 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Skills</a>
              <a href="/#projects" className="text-gray-200 hover:text-blue-400 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Projects</a>
              <Link to="/notebook" className="text-gray-200 hover:text-blue-400 transition-colors flex items-center gap-2 font-medium" onClick={() => setIsMenuOpen(false)}>
                <BookOpen size={16} />
                Digital Notebook
              </Link>
              <a href="/#contact" className="text-gray-200 hover:text-blue-400 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// Animated Text Component
function AnimatedText({ text, className = "" }) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text]);

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
}

// Portfolio Component
function Portfolio() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://formspree.io/f/xanbwnqn', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        alert('Thank you for your message! I\'ll get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      alert('Sorry, there was an error sending your message. Please email me directly at prabhatpaswan028@gmail.com');
      console.error('Contact form error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const downloadResume = () => {
    // Create a dummy resume content
    const resumeContent = `
PRABHAT KUMAR
Full-Stack Developer
Email: prabhatpaswan028@gmail.com
GitHub: github.com/Prabhav-sys
LinkedIn: linkedin.com/in/parbhat-kumar-321547323

SUMMARY
Passionate Full-Stack Developer with 3+ years of experience in creating impactful digital experiences. 
Specialized in React, Node.js, and modern web technologies. Strong focus on clean code and user experience.

TECHNICAL SKILLS
• Frontend: React, Next.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS
• Backend: Node.js, Express.js, RESTful APIs, GraphQL
• Databases: MongoDB, PostgreSQL, MySQL
• Tools: Git, Docker, AWS, Webpack, Vite
• Other: Responsive Design, Performance Optimization, Testing

EXPERIENCE
Senior Full-Stack Developer | 2022 - Present
• Developed and maintained 15+ web applications using React and Node.js
• Improved application performance by 40% through code optimization
• Led a team of 3 developers on multiple projects
• Implemented CI/CD pipelines reducing deployment time by 60%

Full-Stack Developer | 2021 - 2022
• Built responsive web applications serving 10,000+ users
• Collaborated with design teams to implement pixel-perfect UIs
• Integrated third-party APIs and payment systems
• Maintained 99.9% uptime for production applications

PROJECTS
E-Commerce Platform
• Full-stack solution with React, Node.js, and MongoDB
• Integrated Stripe payment processing
• Implemented real-time inventory management

Social Media Dashboard
• Analytics dashboard with real-time data visualization
• Built with Next.js, TypeScript, and Chart.js
• Optimized for mobile and desktop experiences

Task Management App
• Collaborative platform with real-time synchronization
• WebSocket implementation for live updates
• Firebase integration for authentication and data storage

EDUCATION
Bachelor of Technology in Computer Science
XYZ University | 2017 - 2021

CERTIFICATIONS
• AWS Certified Developer Associate
• MongoDB Certified Developer
• React Developer Certification

ACHIEVEMENTS
• Contributed to 5+ open-source projects
• Speaker at 3 tech conferences
• Mentored 10+ junior developers
• Published 15+ technical articles
    `;

    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Prabhat_Kumar_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const skills = [
    'React', 'Next.js', 'Node.js', 'Tailwind CSS', 
    'JavaScript', 'TypeScript', 'Express.js', 'MongoDB',
    'PostgreSQL', 'Git', 'Docker', 'AWS'
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with modern UI/UX and secure payment integration.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      status: 'Live',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media management with real-time data visualization.',
      tech: ['Next.js', 'TypeScript', 'Chart.js', 'PostgreSQL'],
      status: 'In Development',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management with team features and real-time synchronization.',
      tech: ['React', 'Firebase', 'Tailwind CSS', 'WebSockets'],
      status: 'Live',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center py-32 px-4 text-center relative min-h-screen">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 via-transparent to-transparent"></div>
        <div className="relative z-10">
          <div className="mb-8">
            <h1 className="text-6xl md:text-7xl font-bold tracking-wide mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
              <AnimatedText text="Prabhat Kumar" />
            </h1>
          </div>
          <p className="text-xl md:text-2xl max-w-3xl text-gray-300 mb-8 leading-relaxed">
            Full-Stack Developer crafting impactful digital experiences with clean code and elegant design
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a href="#projects" className="bg-gradient-to-r from-blue-600 to-blue-500 px-8 py-3 rounded-full hover:from-blue-500 hover:to-blue-400 transition-all duration-300 transform hover:scale-105 font-medium">
              View Projects
            </a>
            <button 
              onClick={downloadResume}
              className="border border-gray-400 px-8 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2 font-medium"
            >
              <Download size={18} />
              Download CV
            </button>
          </div>
          <div className="flex justify-center space-x-6">
            <a href="mailto:prabhatpaswan028@gmail.com" className="p-3 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors hover:scale-110 transform">
              <Mail size={20} />
            </a>
            <a href="https://github.com/Prabhav-sys" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors hover:scale-110 transform">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/parbhat-kumar-321547323" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors hover:scale-110 transform">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 animate-bounce">
          <ChevronDown size={32} className="text-gray-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          About Me
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <p className="text-lg leading-relaxed text-gray-300 mb-6">
              I'm Prabhat Kumar, a passionate full-stack developer with a deep love for
              crafting elegant and high-performance digital experiences. I bring ideas to life
              with clean code and seamless design, bridging the gap between functionality and aesthetics.
            </p>
            <p className="text-lg leading-relaxed text-gray-300 mb-6">
              With expertise in React, Node.js, and modern design systems, I create scalable
              applications that deliver exceptional user experiences. I believe in writing
              maintainable code and following best practices.
            </p>
            <p className="text-gray-400">
              Outside of development, I explore social issues, create documentary content, and
              design meaningful projects that reflect societal transformation.
            </p>
          </div>
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-6 rounded-xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:scale-105">
              <div className="flex items-center gap-3 mb-4">
                <User className="text-blue-400" size={20} />
                <h3 className="font-semibold">Experience</h3>
              </div>
              <p className="text-gray-300">3+ Years</p>
              <p className="text-sm text-gray-400">Full-Stack Development</p>
            </div>
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-6 rounded-xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="text-purple-400" size={20} />
                <h3 className="font-semibold">Projects</h3>
              </div>
              <p className="text-gray-300">20+ Completed</p>
              <p className="text-sm text-gray-400">Web Applications</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-6 py-20 bg-gradient-to-b from-[#0a0a0a] to-[#111111]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill}
                className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 p-6 rounded-xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/10 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <p className="text-center text-lg font-medium group-hover:text-blue-400 transition-colors">
                  {skill}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 rounded-xl overflow-hidden border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10 group"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    project.status === 'Live' 
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                      : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(tech => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs border border-blue-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors text-sm">
                    <ExternalLink size={14} />
                    Live Demo
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-600 hover:border-gray-500 rounded-lg transition-colors text-sm">
                    <Github size={14} />
                    Code
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Digital Notebook Section */}
      <section className="px-6 py-20 text-center bg-gradient-to-b from-[#0a0a0a] to-[#111111]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            My Digital Notebook
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            A modern space for thoughts, ideas, code snippets, and creative explorations
          </p>
          <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300">
            <div className="flex items-center justify-center gap-3 mb-4">
              <BookOpen className="text-blue-400" size={24} />
              <h3 className="text-xl font-semibold">Latest Entries</h3>
            </div>
            <p className="text-gray-300 mb-6">
              Explore my thoughts on web development, design patterns, life experiences, and creative projects.
            </p>
            <Link
              to="/notebook"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 rounded-full hover:from-blue-500 hover:to-purple-500 transition-all duration-300 font-medium group"
            >
              Open Notebook
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-20 max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Let's Connect
        </h2>
        <p className="text-gray-400 mb-12 text-center text-lg">
          Want to work together or just say hi? Drop me a message!
        </p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full p-4 rounded-xl bg-gray-800/50 border border-gray-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full p-4 rounded-xl bg-gray-800/50 border border-gray-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                placeholder="john@example.com"
              />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={6}
              className="w-full p-4 rounded-xl bg-gray-800/50 border border-gray-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
              placeholder="Tell me about your project or just say hello!"
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-xl hover:from-blue-500 hover:to-purple-500 transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Sending...
              </>
            ) : (
              <>
                <Mail size={18} />
                Send Message
              </>
            )}
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 py-8 border-t border-gray-800/50 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-4">
          <p>&copy; {new Date().getFullYear()} Prabhat Kumar. All rights reserved.</p>
          <p className="mt-2">Built with React, TypeScript & Tailwind CSS</p>
        </div>
      </footer>
    </main>
  );
}

// Digital Notebook Component
function DigitalNotebook() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [entries, setEntries] = useState([
    {
      id: 1,
      title: "Building Scalable React Applications",
      category: 'code',
      date: '2024-01-15',
      preview: "Today I explored advanced patterns for building scalable React applications. The key is to think about component composition and state management from the beginning...",
      tags: ['React', 'Architecture', 'Best Practices'],
      mood: '🚀'
    },
    {
      id: 2,
      title: "The Art of Problem Solving",
      category: 'thoughts',
      date: '2024-01-12',
      preview: "Problem solving isn't just about finding solutions—it's about understanding the problem deeply. Today I reflected on my approach to tackling complex challenges...",
      tags: ['Problem Solving', 'Mindset', 'Growth'],
      mood: '🧠'
    },
    {
      id: 3,
      title: "Coffee Shop Coding Sessions",
      category: 'life',
      date: '2024-01-10',
      preview: "There's something magical about coding in a coffee shop. The ambient noise, the smell of coffee, and the energy of people around you creates the perfect atmosphere...",
      tags: ['Productivity', 'Environment', 'Coding'],
      mood: '☕'
    },
    {
      id: 4,
      title: "TypeScript Tips & Tricks",
      category: 'code',
      date: '2024-01-08',
      preview: "Here are some advanced TypeScript patterns I've discovered that make code more maintainable and type-safe. These utilities have saved me countless hours...",
      tags: ['TypeScript', 'Tips', 'Development'],
      mood: '💡'
    },
    {
      id: 5,
      title: "The Future of Web Development",
      category: 'thoughts',
      date: '2024-01-05',
      preview: "Web development is evolving rapidly. From AI-assisted coding to new frameworks, the landscape is changing. Here are my thoughts on where we're heading...",
      tags: ['Future', 'Web Dev', 'Technology'],
      mood: '🔮'
    },
    {
      id: 6,
      title: "Minimalist Design Philosophy",
      category: 'ideas',
      date: '2024-01-03',
      preview: "Less is more. This principle applies not just to design but to code, life, and everything in between. Today I'm exploring how minimalism shapes my work...",
      tags: ['Design', 'Philosophy', 'Minimalism'],
      mood: '✨'
    }
  ]);

  const categories = [
    { id: 'all', name: 'All Entries', icon: BookOpen },
    { id: 'code', name: 'Code & Tech', icon: Code },
    { id: 'thoughts', name: 'Thoughts', icon: Lightbulb },
    { id: 'life', name: 'Life & Growth', icon: Heart },
    { id: 'ideas', name: 'Random Ideas', icon: Star }
  ];

  const handleAddEntry = (newEntry) => {
    const entry = {
      ...newEntry,
      id: Math.max(...entries.map(e => e.id), 0) + 1
    };
    setEntries([entry, ...entries]);
  };

  const handleEditEntry = (id, updatedEntry) => {
    setEntries(entries.map(entry => 
      entry.id === id ? { ...entry, ...updatedEntry } : entry
    ));
  };

  const handleDeleteEntry = (id) => {
    if (confirm('Are you sure you want to delete this entry?')) {
      setEntries(entries.filter(entry => entry.id !== id));
    }
  };

  const filteredEntries = selectedCategory === 'all' 
    ? entries 
    : entries.filter(entry => entry.category === selectedCategory);

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen font-sans pt-20">
      {/* Import AdminPanel */}
      <AdminPanel 
        entries={entries}
        onAddEntry={handleAddEntry}
        onEditEntry={handleEditEntry}
        onDeleteEntry={handleDeleteEntry}
      />
      
      {/* Header */}
      <div className="max-w-4xl mx-auto px-6 py-12 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Digital Notebook
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          A collection of thoughts, ideas, code snippets, and life experiences
        </p>
        
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(category => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
                }`}
              >
                <Icon size={16} />
                {category.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Entries Grid */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEntries.map((entry, index) => (
            <div
              key={entry.id}
              className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 rounded-xl p-6 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10 group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{entry.mood}</span>
                <span className="text-sm text-gray-400">{entry.date}</span>
              </div>
              
              <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-400 transition-colors">
                {entry.title}
              </h3>
              
              <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                {entry.preview}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {entry.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs border border-blue-500/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  entry.category === 'code' ? 'bg-green-500/20 text-green-400' :
                  entry.category === 'thoughts' ? 'bg-purple-500/20 text-purple-400' :
                  entry.category === 'life' ? 'bg-pink-500/20 text-pink-400' :
                  'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {categories.find(cat => cat.id === entry.category)?.name}
                </span>
                
                <button className="text-blue-400 hover:text-blue-300 transition-colors">
                  Read more →
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {filteredEntries.length === 0 && (
          <div className="text-center py-12">
            <Coffee size={48} className="mx-auto text-gray-600 mb-4" />
            <p className="text-gray-400">No entries found in this category yet.</p>
          </div>
        )}
      </div>

      {/* Add Entry Button */}
      <div className="fixed bottom-8 right-8">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
        >
          <MessageSquare size={24} className="group-hover:rotate-12 transition-transform" />
        </button>
      </div>
    </div>
  );
}

// Main App Component
export default function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/notebook" element={<DigitalNotebook />} />
        </Routes>
      </div>
    </Router>
  );
}