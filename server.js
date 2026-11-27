const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Data stores in-memory & file persist
const DATA_FILE = path.join(__dirname, 'data.json');

function initData() {
  if (!fs.existsSync(DATA_FILE)) {
    const initialData = {
      courses: [
        {
          id: 'fullstack-web-dev',
          title: 'Full-Stack Web Development Bootcamp',
          category: 'Web Development',
          level: 'Beginner to Advanced',
          duration: '12 Weeks',
          rating: 4.9,
          reviewsCount: 1420,
          price: 4999,
          originalPrice: 14999,
          discount: '66% OFF',
          badge: 'Bestseller',
          description: 'Master frontend to backend with React 19, Node.js, Express, PostgreSQL, MongoDB, Next.js, and cloud deployments.',
          image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
          instructor: 'Alex Rivera, Ex-Senior Lead Engineer',
          modules: [
            'Modern JavaScript ES6+ & TypeScript Essentials',
            'Frontend Mastery with React 19, TailwindCSS & State Management',
            'Backend Architecture: Node.js, REST APIs, Microservices & GraphQL',
            'Databases: PostgreSQL, Prisma ORM, MongoDB & Redis',
            'DevOps, CI/CD, Docker & AWS Cloud Deployment',
            'Capstone Production Project & Live Internship Assessment'
          ],
          features: [
            'Lifetime Content Access',
            'Live Mentor Doubt Clearing',
            'Verified Industry Certificate',
            'Internship Opportunity for Top Performers',
            'Hackathon Access'
          ]
        },
        {
          id: 'ai-robotics',
          title: 'Applied AI & Robotics Specialization',
          category: 'Artificial Intelligence',
          level: 'Intermediate',
          duration: '10 Weeks',
          rating: 4.95,
          reviewsCount: 890,
          price: 5999,
          originalPrice: 17999,
          discount: '67% OFF',
          badge: 'High Demand',
          description: 'Explore neural networks, computer vision, autonomous navigation, ROS2, and simulated robotic arm kinematics.',
          image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
          instructor: 'Dr. Elena Rostova, Robotics Research Scientist',
          modules: [
            'Python for Robotics & Mathematics for ML',
            'Computer Vision with OpenCV, YOLOv8 & PyTorch',
            'Robot Operating System (ROS 2) Core Architecture',
            'Sensor Fusion (LiDAR, IMU, Depth Cameras)',
            'Autonomous Navigation (SLAM, Path Planning)',
            'End-to-End Simulation in Gazebo & Hardware Deployment'
          ],
          features: [
            'Hands-on Lab Simulators',
            'Real-world Perception Datasets',
            'Research Mentorship',
            'Industry Certificate',
            'Performance-based Internship'
          ]
        },
        {
          id: 'data-analytics',
          title: 'Advanced Data Analytics & Business Intelligence',
          category: 'Data Science',
          level: 'Beginner to Advanced',
          duration: '8 Weeks',
          rating: 4.88,
          reviewsCount: 1150,
          price: 3999,
          originalPrice: 11999,
          discount: '66% OFF',
          badge: 'Popular',
          description: 'Transform complex business datasets into decisive insights with SQL, Python Pandas, Power BI, and predictive modeling.',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
          instructor: 'Marcus Chen, Principal Data Architect',
          modules: [
            'Advanced SQL for BigQuery & Enterprise Data Warehousing',
            'Exploratory Data Analysis with Python & Pandas',
            'Interactive Dashboards with Power BI & Tableau',
            'Statistical Testing, A/B Testing & Metric Design',
            'Machine Learning Predictive Modeling for Business',
            'Portfolio Ready Executive Capstones'
          ],
          features: [
            'Real Financial & E-commerce Datasets',
            'Executive Presentation Coaching',
            'Industry Certificate',
            'Internship Fast-Track',
            '1-on-1 Resume Review'
          ]
        },
        {
          id: 'cloud-devops',
          title: 'Cloud Engineering & DevOps Professional',
          category: 'Cloud & DevOps',
          level: 'Intermediate',
          duration: '10 Weeks',
          rating: 4.85,
          reviewsCount: 760,
          price: 5499,
          originalPrice: 16499,
          discount: '67% OFF',
          badge: 'Trending',
          description: 'Master Infrastructure as Code, Kubernetes orchestration, Docker, Terraform, GitHub Actions, and AWS Cloud Architecture.',
          image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
          instructor: 'Sarah Jenkins, Senior Cloud Solutions Architect',
          modules: [
            'Linux Kernel, Shell Scripting & Network Security',
            'Containerization with Docker & Multi-stage Builds',
            'Kubernetes Cluster Architecture, Helm & Ingress',
            'Infrastructure as Code (Terraform & OpenTofu)',
            'CI/CD Pipelines with GitHub Actions & ArgoCD',
            'Production Site Reliability Engineering & Observability'
          ],
          features: [
            'Cloud Sandbox Credits',
            'Real Infrastructure Challenges',
            'Production SRE Scenarios',
            'Verified Certificate',
            'Internship Matching'
          ]
        }
      ],
      hackathons: [
        {
          id: 'hackathon-hero-2026',
          title: 'Hackathon Hero 2026: Global Tech Sprint',
          tagline: 'Code, Innovate, Win Real Internships & Cash Rewards',
          prizePool: '₹2,50,000 + Top Hiring Pipeline',
          status: 'Registration Open',
          startDate: 'December 12, 2026',
          duration: '48 Hours Live Virtual',
          participantsCount: 3420,
          categories: ['AI/ML & Generative AI', 'Web3 & Fintech', 'Full-Stack Scalable Apps', 'Autonomous Robotics'],
          image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
          description: 'Collaborate with top developers across the country to solve genuine industry challenges. Evaluated directly by VP of Engineering and Tech Founders.'
        },
        {
          id: 'ai-agents-challenge',
          title: 'Autonomous AI Agents & Automation Hack',
          tagline: 'Build next-gen multi-agent systems and real-world workflows',
          prizePool: '₹1,50,000 + Research Grants',
          status: 'Upcoming',
          startDate: 'January 20, 2027',
          duration: '36 Hours',
          participantsCount: 1850,
          categories: ['Agentic Workflows', 'Computer Vision Agents', 'Tool-calling Assistants'],
          image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
          description: 'Design autonomous AI systems using modern LLM frameworks, MCP protocol integrations, and automated decision engines.'
        }
      ],
      internships: {
        title: 'Performance-Based Internship Acceleration Program',
        description: 'At Skyinten, exceptional performance converts directly to corporate opportunities. Top learners completing assignments and capstone reviews receive verified internship placements with our partner startups and tech leaders.',
        steps: [
          { step: '01', title: 'Complete Course Work', desc: 'Maintain >85% attendance, submit all assignments, and finish capstone projects.' },
          { step: '02', title: 'Internship Benchmark Evaluation', desc: 'Demonstrate code quality, system design, and communication in live technical review.' },
          { step: '03', title: 'Placement & Industry Onboarding', desc: 'Receive offer letters with stipend, active mentoring, and real production ticket ownership.' }
        ],
        hiringPartners: [
          'Novastack Systems', 'Apex Dynamics', 'Krypton Labs', 'Cognitive Cloud', 'Zenith AI', 'HyperLink Networks'
        ]
      },
      testimonials: [
        {
          name: 'Rohan Sharma',
          role: 'Full-Stack Developer at Novastack',
          course: 'Full-Stack Web Development Bootcamp',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
          quote: 'The hands-on capstone and Hackathon Hero gave me the real portfolio that caught recruiters attention. Secured a high-paying internship within 3 weeks of completion!'
        },
        {
          name: 'Pooja Iyer',
          role: 'Data Analyst at MetricFlow',
          course: 'Advanced Data Analytics & BI',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
          quote: 'The SQL and Power BI exercises were identical to real production problems. The doubt-clearing sessions and career mentorship were world-class.'
        },
        {
          name: 'Aditya Verma',
          role: 'Robotics Engineer at AutomateX',
          course: 'Applied AI & Robotics',
          avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
          quote: 'Finding hands-on ROS2 and Gazebo curriculum was impossible elsewhere. Skyinten delivered top-tier quality and supported me all the way to my current role.'
        }
      ],
      faqs: [
        {
          q: 'How do I access course materials upon enrollment?',
          a: 'Access is completely digital and immediate. Once your payment is verified, your student dashboard is unlocked with instant access to recorded modules, assignment repositories, and community channels.'
        },
        {
          q: 'How does the performance-based internship program work?',
          a: 'Students who maintain high assignment submission quality (>85%) and pass the final capstone review are fast-tracked into technical interview rounds with our verified hiring partners.'
        },
        {
          q: 'What is the refund and cancellation policy?',
          a: 'We offer a 7-day money-back guarantee if you have consumed less than 25% of the course content, ensuring risk-free enrollment.'
        },
        {
          q: 'Are certificates verified and shareable on LinkedIn?',
          a: 'Yes, every graduate receives a tamper-proof digital certificate with a unique verification code and direct one-click add to LinkedIn feature.'
        },
        {
          q: 'What happens during live doubt-clearing sessions?',
          a: 'Industry mentors hold regular interactive live sessions where you can share your screen, debug complex code, and discuss real-world architectural design.'
        }
      ],
      users: [],
      enrollments: [],
      hackathonRegistrations: [],
      inquiries: []
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
  }
}

initData();

function loadData() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  } catch (err) {
    return {};
  }
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// REST API Endpoints
app.get('/api/courses', (req, res) => {
  const data = loadData();
  res.json({ success: true, courses: data.courses });
});

app.get('/api/courses/:id', (req, res) => {
  const data = loadData();
  const course = data.courses.find(c => c.id === req.params.id);
  if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
  res.json({ success: true, course });
});

app.get('/api/hackathons', (req, res) => {
  const data = loadData();
  res.json({ success: true, hackathons: data.hackathons });
});

app.get('/api/testimonials', (req, res) => {
  const data = loadData();
  res.json({ success: true, testimonials: data.testimonials });
});

app.get('/api/faqs', (req, res) => {
  const data = loadData();
  res.json({ success: true, faqs: data.faqs });
});

app.get('/api/internships', (req, res) => {
  const data = loadData();
  res.json({ success: true, internships: data.internships });
});

// User Registration / Auth
app.post('/api/auth/register', (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Please provide name, email, and password.' });
  }

  const data = loadData();
  const existing = data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ success: false, message: 'Account with this email already exists.' });
  }

  const newUser = {
    id: 'user_' + Date.now(),
    name,
    email: email.toLowerCase(),
    phone: phone || '',
    password,
    createdAt: new Date().toISOString()
  };

  data.users.push(newUser);
  saveData(data);

  res.json({
    success: true,
    message: 'Registration successful! Welcome to Skyinten.',
    user: { id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  const data = loadData();
  const user = data.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid email or password.' });
  }

  const userEnrollments = data.enrollments.filter(e => e.userId === user.id);
  const userHackathons = data.hackathonRegistrations.filter(
    h => h.userId === user.id || (h.email && h.email.toLowerCase() === user.email.toLowerCase())
  );

  res.json({
    success: true,
    message: 'Login successful!',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      role: user.role || 'student',
      college: user.college || '',
      skills: user.skills || '',
      github: user.github || '',
      bio: user.bio || ''
    },
    enrollments: userEnrollments,
    hackathons: userHackathons
  });
});

// Enroll in a course
app.post('/api/enroll', (req, res) => {
  const { userId, courseId, userName, userEmail } = req.body;
  if (!courseId) {
    return res.status(400).json({ success: false, message: 'Course ID is required.' });
  }

  const data = loadData();
  const course = data.courses.find(c => c.id === courseId);
  if (!course) {
    return res.status(404).json({ success: false, message: 'Course not found.' });
  }

  const enrollment = {
    id: 'enr_' + Date.now(),
    userId: userId || 'guest_' + Math.random().toString(36).substring(7),
    userName: userName || 'Student',
    userEmail: userEmail || 'student@skyinten.local',
    courseId,
    courseTitle: course.title,
    pricePaid: course.price,
    date: new Date().toISOString(),
    progress: 20,
    certificateEligible: true,
    status: 'Active'
  };

  data.enrollments.push(enrollment);
  saveData(data);

  res.json({
    success: true,
    message: `Congratulations! Successfully enrolled in ${course.title}. Instant dashboard access is granted.`,
    enrollment
  });
});

// Hackathon Hero registration
app.post('/api/hackathon/register', (req, res) => {
  const { hackathonId, name, email, phone, track, experience, teamName } = req.body;
  if (!hackathonId || !name || !email) {
    return res.status(400).json({ success: false, message: 'Hackathon ID, Name, and Email are required.' });
  }

  const data = loadData();
  const reg = {
    id: 'hack_' + Date.now(),
    hackathonId,
    name,
    email,
    phone: phone || '',
    track: track || 'General',
    experience: experience || 'Beginner',
    teamName: teamName || 'Solo Pioneer',
    registeredAt: new Date().toISOString()
  };

  data.hackathonRegistrations.push(reg);
  saveData(data);

  res.json({
    success: true,
    message: 'Registered for Hackathon Hero! Welcome kit and discord link have been dispatched.',
    registration: reg
  });
});

// Contact / Inquiry
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Name, email and message are required.' });
  }

  const data = loadData();
  const inquiry = {
    id: 'inq_' + Date.now(),
    name,
    email,
    subject: subject || 'General Query',
    message,
    date: new Date().toISOString()
  };

  data.inquiries.push(inquiry);
  saveData(data);

  res.json({
    success: true,
    message: 'Thank you for reaching out to Skyinten. Our team will contact you within 24 hours.'
  });
});

// Dashboard stats for a user
app.get('/api/dashboard/:userId', (req, res) => {
  const data = loadData();
  const user = data.users.find(u => u.id === req.params.userId);
  const enrollments = data.enrollments.filter(e => e.userId === req.params.userId);
  const hackathons = data.hackathonRegistrations.filter(h => h.userId === req.params.userId);

  res.json({
    success: true,
    user: user ? { id: user.id, name: user.name, email: user.email } : null,
    enrollments,
    hackathons
  });
});

// Multi-Page routes
app.get('/courses', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'courses.html'));
});

app.get('/hackathons', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'hackathons.html'));
});

app.get('/internships', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'internships.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// =========================================================================
// STUDENT PROFILE & HACKATHON HISTORY APIs
// =========================================================================
app.get('/api/student/profile/:userId', (req, res) => {
  const data = loadData();
  const user = data.users.find(u => u.id === req.params.userId);
  if (!user) return res.status(404).json({ success: false, message: 'Student not found.' });

  const hackathons = data.hackathonRegistrations.filter(
    h => h.userId === user.id || (h.email && h.email.toLowerCase() === user.email.toLowerCase())
  ).map(h => {
    const hackObj = (data.hackathons || []).find(x => x.id === h.hackathonId);
    return {
      ...h,
      modules: (hackObj && hackObj.modules && hackObj.modules.length)
        ? hackObj.modules
        : ['Ideation & Architecture', 'Core Build Sprint', 'Final Demo & Evaluation']
    };
  });
  const enrollments = data.enrollments.filter(e => e.userId === user.id);
  const submissions = (data.assignmentSubmissions || []).filter(s => s.userId === user.id);

  res.json({
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      role: user.role || 'student',
      college: user.college || '',
      skills: user.skills || '',
      github: user.github || '',
      bio: user.bio || ''
    },
    hackathons,
    enrollments,
    submissions
  });
});

app.post('/api/student/assignments/submit', (req, res) => {
  const { userId, hackathonId, moduleName, link } = req.body;
  if (!userId || !hackathonId || !moduleName) {
    return res.status(400).json({ success: false, message: 'Missing required fields.' });
  }
  const data = loadData();
  if (!data.assignmentSubmissions) data.assignmentSubmissions = [];
  const sub = {
    id: 'sub_' + Date.now(),
    userId,
    hackathonId,
    moduleName,
    link: link || 'https://github.com/skyinten/submission',
    status: 'Submitted',
    submittedAt: new Date().toISOString()
  };
  data.assignmentSubmissions.push(sub);
  saveData(data);
  res.json({ success: true, message: `Submitted "${moduleName}"!`, submission: sub });
});

app.put('/api/student/profile/:userId', (req, res) => {
  const data = loadData();
  const idx = data.users.findIndex(u => u.id === req.params.userId);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Student not found.' });

  const { name, email, phone, college, skills, github, bio } = req.body;
  if (name) data.users[idx].name = name;
  if (email) data.users[idx].email = email;
  if (phone !== undefined) data.users[idx].phone = phone;
  if (college !== undefined) data.users[idx].college = college;
  if (skills !== undefined) data.users[idx].skills = skills;
  if (github !== undefined) data.users[idx].github = github;
  if (bio !== undefined) data.users[idx].bio = bio;

  saveData(data);
  const u = data.users[idx];
  res.json({
    success: true,
    message: 'Profile updated successfully!',
    user: {
      id: u.id,
      name: u.name,
      email: u.email,
      phone: u.phone || '',
      role: u.role || 'student',
      college: u.college || '',
      skills: u.skills || '',
      github: u.github || '',
      bio: u.bio || ''
    }
  });
});

// =========================================================================
// SUPER ADMIN APIs (Hackathons, Students, Registrations & Certificates)
// =========================================================================
app.get('/api/admin/overview', (req, res) => {
  const data = loadData();
  const students = data.users
    .filter(u => u.role !== 'admin')
    .map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      phone: u.phone || '',
      college: u.college || '',
      skills: u.skills || '',
      github: u.github || '',
      status: u.status || 'Active',
      createdAt: u.createdAt || new Date().toISOString()
    }));

  res.json({
    success: true,
    hackathons: data.hackathons || [],
    students,
    registrations: data.hackathonRegistrations || [],
    enrollments: data.enrollments || [],
    emailLogs: data.emailLogs || []
  });
});

app.post('/api/admin/hackathons', (req, res) => {
  const { title, date, prizePool, duration, tracks, modules, status } = req.body;
  if (!title) return res.status(400).json({ success: false, message: 'Hackathon title is required.' });

  const data = loadData();
  const newHack = {
    id: 'hack-' + Date.now(),
    title,
    date: date || 'TBD 2026',
    prizePool: prizePool || '₹1,00,000',
    duration: duration || '48 Hours',
    tracks: Array.isArray(tracks) ? tracks : (tracks ? tracks.split(',').map(t => t.trim()).filter(Boolean) : ['Open Innovation']),
    modules: Array.isArray(modules) ? modules : (modules ? modules.split(',').map(m => m.trim()).filter(Boolean) : ['Ideation & Architecture', 'Core Build Sprint', 'Final Demo & Evaluation']),
    status: status || 'Open'
  };
  data.hackathons.push(newHack);
  saveData(data);
  res.json({ success: true, message: 'Hackathon created!', hackathon: newHack });
});

app.put('/api/admin/hackathons/:id', (req, res) => {
  const data = loadData();
  const idx = data.hackathons.findIndex(h => h.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Hackathon not found.' });

  const { title, date, prizePool, duration, tracks, modules, status } = req.body;
  if (title) data.hackathons[idx].title = title;
  if (date) data.hackathons[idx].date = date;
  if (prizePool) data.hackathons[idx].prizePool = prizePool;
  if (duration) data.hackathons[idx].duration = duration;
  if (status) data.hackathons[idx].status = status;
  if (tracks !== undefined) {
    data.hackathons[idx].tracks = Array.isArray(tracks)
      ? tracks
      : tracks.split(',').map(t => t.trim()).filter(Boolean);
  }
  if (modules !== undefined) {
    data.hackathons[idx].modules = Array.isArray(modules)
      ? modules
      : modules.split(',').map(m => m.trim()).filter(Boolean);
  }
  saveData(data);
  res.json({ success: true, message: 'Hackathon updated!', hackathon: data.hackathons[idx] });
});

// Auto-publish hackathon results & deliver to students' individual emails + dashboards
app.post('/api/admin/hackathons/:id/publish-results', (req, res) => {
  const data = loadData();
  const hack = data.hackathons.find(h => h.id === req.params.id);
  if (!hack) return res.status(404).json({ success: false, message: 'Hackathon not found.' });

  if (!data.emailLogs) data.emailLogs = [];
  const regs = data.hackathonRegistrations.filter(r => r.hackathonId === hack.id);

  regs.forEach((reg, idx) => {
    const score = reg.score || (95 - idx * 4 > 65 ? 95 - idx * 4 : 72);
    const rank = idx + 1;
    const resultStatus = rank === 1 ? 'Winner' : rank === 2 ? 'Runner-Up' : 'Qualified';
    const certId = reg.certificateId || ('SKY-' + Math.floor(100000 + Math.random() * 900000));

    reg.score = score;
    reg.rank = rank;
    reg.resultStatus = resultStatus;
    reg.status = 'Completed';
    reg.certificateStatus = 'Issued';
    reg.certificateId = certId;
    reg.resultEmailSent = true;
    reg.resultPublishedAt = new Date().toISOString();

    data.emailLogs.unshift({
      id: 'mail_' + Date.now() + '_' + idx,
      to: reg.email,
      studentName: reg.name,
      hackathonTitle: hack.title,
      subject: `Results Published: ${hack.title} (${resultStatus})`,
      body: `Hi ${reg.name}, your result for ${hack.title} is ${resultStatus} (Rank #${rank}, Score: ${score}/100). Certificate ID: ${certId}.`,
      sentAt: new Date().toISOString()
    });
  });

  hack.status = 'Completed';
  saveData(data);
  res.json({
    success: true,
    message: `Published results for ${regs.length} participant(s) and delivered to their individual emails & dashboards.`,
    count: regs.length
  });
});

app.delete('/api/admin/hackathons/:id', (req, res) => {
  const data = loadData();
  data.hackathons = data.hackathons.filter(h => h.id !== req.params.id);
  saveData(data);
  res.json({ success: true, message: 'Hackathon deleted.' });
});

app.put('/api/admin/students/:id', (req, res) => {
  const data = loadData();
  const idx = data.users.findIndex(u => u.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Student not found.' });

  const { name, email, phone, college, skills, status } = req.body;
  if (name) data.users[idx].name = name;
  if (email) data.users[idx].email = email;
  if (phone !== undefined) data.users[idx].phone = phone;
  if (college !== undefined) data.users[idx].college = college;
  if (skills !== undefined) data.users[idx].skills = skills;
  if (status !== undefined) data.users[idx].status = status;
  saveData(data);
  res.json({ success: true, message: 'Student updated!' });
});

app.delete('/api/admin/students/:id', (req, res) => {
  const data = loadData();
  data.users = data.users.filter(u => u.id !== req.params.id);
  saveData(data);
  res.json({ success: true, message: 'Student removed.' });
});

app.put('/api/admin/registrations/:id', (req, res) => {
  const data = loadData();
  const idx = data.hackathonRegistrations.findIndex(r => r.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Registration not found.' });

  const { status, certificateStatus, certificateId } = req.body;
  if (status) data.hackathonRegistrations[idx].status = status;
  if (certificateStatus) data.hackathonRegistrations[idx].certificateStatus = certificateStatus;
  if (certificateId) data.hackathonRegistrations[idx].certificateId = certificateId;
  saveData(data);
  res.json({ success: true, message: 'Registration updated!', registration: data.hackathonRegistrations[idx] });
});

// Fallback to index.html for non-API routes
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

function seedDemoAccounts() {
  const data = loadData();
  let changed = false;

  if (!data.users.find(u => u.email === 'admin@skyinten.com')) {
    data.users.push({
      id: 'admin_demo_1',
      name: 'Super Admin',
      email: 'admin@skyinten.com',
      password: 'admin123',
      phone: '+91 98765 00001',
      role: 'admin',
      status: 'Active',
      createdAt: new Date().toISOString()
    });
    changed = true;
  }

  if (!data.users.find(u => u.email === 'student@skyinten.com')) {
    data.users.push({
      id: 'student_demo_1',
      name: 'Aarav Sharma',
      email: 'student@skyinten.com',
      password: 'student123',
      phone: '+91 98765 43210',
      role: 'student',
      college: 'IIT Delhi',
      skills: 'React, Node.js, Python, Docker',
      github: 'https://github.com/aarav-sharma',
      bio: 'Full-stack developer & AI enthusiast building scalable web apps.',
      status: 'Active',
      createdAt: new Date().toISOString()
    });
    changed = true;
  }

  const demoRegs = [
    {
      id: 'hack_demo_1',
      hackathonId: 'hackathon-hero-2026',
      hackathonTitle: 'Hackathon Hero 2026',
      userId: 'student_demo_1',
      name: 'Aarav Sharma',
      email: 'student@skyinten.com',
      phone: '+91 98765 43210',
      track: 'Autonomous AI & Agentic Systems',
      teamName: 'Quantum Builders',
      status: 'Completed',
      certificateStatus: 'Issued',
      certificateId: 'SKY-HH26-8841',
      registeredAt: '2026-10-15T10:30:00.000Z'
    },
    {
      id: 'hack_demo_2',
      hackathonId: 'cloud-sprint-2026',
      hackathonTitle: 'Cloud Native Sprint 2026',
      userId: 'student_demo_1',
      name: 'Aarav Sharma',
      email: 'student@skyinten.com',
      phone: '+91 98765 43210',
      track: 'High-Throughput Web & FinTech',
      teamName: 'Solo Pioneer',
      status: 'Winner',
      certificateStatus: 'Issued',
      certificateId: 'SKY-CN26-9920',
      registeredAt: '2026-08-20T14:15:00.000Z'
    }
  ];

  demoRegs.forEach(reg => {
    if (!data.hackathonRegistrations.find(r => r.id === reg.id)) {
      data.hackathonRegistrations.push(reg);
      changed = true;
    }
  });

  if (changed) saveData(data);
}

seedDemoAccounts();

app.listen(PORT, () => {
  console.log(`Skyinten Clone Server is running at http://localhost:${PORT}`);
});
