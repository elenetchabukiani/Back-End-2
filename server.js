const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// JSON Middleware
app.use(express.json());

// ==========================================
// In-Memory Data (მონაცემთა ბაზის იმიტაცია)
// ==========================================

let users = [
  {
    id: 1,
    name: 'ლევან ჩაბუკიანი',
    username: 'levan_ch',
    email: 'levan@example.com',
    role: 'Full Stack Developer',
    location: 'თბილისი, საქართველო',
    bio: 'დაინტერესებული ვარ თანამედროვე ვებ-ტექნოლოგიებითა და ბექენდ დეველოპმენტით.',
    joinedAt: '2024-01-15'
  }
];

let projects = [
  {
    id: 1,
    name: 'E-Commerce პლატფორმა',
    description: 'ონლაინ მაღაზია Express-სა და React-ზე, გადახდის სისტემების ინტეგრაციით.',
    technologies: ['Node.js', 'Express', 'React', 'MongoDB'],
    status: 'Completed',
    year: 2025
  },
  {
    id: 2,
    name: 'Task Management System',
    description: 'დავალებების მართვის აპლიკაცია რეალურ დროში განახლებებით.',
    technologies: ['Node.js', 'Express', 'Socket.io', 'PostgreSQL'],
    status: 'In Progress',
    year: 2026
  },
  {
    id: 3,
    name: 'AI Chatbot API',
    description: 'ჭკვიანი ასისტენტის სერვისი LLM API-ების ინტეგრაციით.',
    technologies: ['Node.js', 'Express', 'Gemini API'],
    status: 'Completed',
    year: 2026
  }
];

let skills = [
  {
    id: 1,
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'REST API', 'GraphQL']
  },
  {
    id: 2,
    category: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'Redis']
  },
  {
    id: 3,
    category: 'Frontend',
    items: ['JavaScript (ES6+)', 'TypeScript', 'React.js', 'HTML5/CSS3']
  },
  {
    id: 4,
    category: 'DevOps & Tools',
    items: ['Git', 'Docker', 'Postman', 'Linux']
  }
];

// ID გენერატორები
let nextUserId = 2;
let nextProjectId = 4;
let nextSkillId = 5;

// ==========================================
// მთავარი Route (API დოკუმენტაცია)
// ==========================================
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'მოგესალმებით Express.js REST API-ში!',
    endpoints: {
      users: {
        'GET /api/users': 'ყველა მომხმარებლის მიღება',
        'GET /api/users/:id': 'კონკრეტული მომხმარებლის მიღება ID-ით',
        'POST /api/users': 'ახალი მომხმარებლის დამატება',
        'PATCH /api/users/:id': 'მომხმარებლის რედაქტირება ID-ით',
        'DELETE /api/users/:id': 'მომხმარებლის წაშლა ID-ით'
      },
      projects: {
        'GET /api/projects': 'ყველა პროექტის მიღება',
        'GET /api/projects/:id': 'კონკრეტული პროექტის მიღება ID-ით',
        'POST /api/projects': 'ახალი პროექტის დამატება',
        'PATCH /api/projects/:id': 'პროექტის რედაქტირება ID-ით',
        'DELETE /api/projects/:id': 'პროექტის წაშლა ID-ით'
      },
      skills: {
        'GET /api/skills': 'ყველა უნარის მიღება',
        'GET /api/skills/:id': 'კონკრეტული უნარის მიღება ID-ით',
        'POST /api/skills': 'ახალი უნარის დამატება',
        'PATCH /api/skills/:id': 'უნარის რედაქტირება ID-ით',
        'DELETE /api/skills/:id': 'უნარის წაშლა ID-ით'
      }
    }
  });
});

// თავსებადობისთვის (ძველი endpoint /api/user)
app.get('/api/user', (req, res) => {
  res.status(200).json({
    success: true,
    data: users[0] || null
  });
});

// ==========================================
// 1. USERS CRUD ოპერაციები
// ==========================================

// GET ALL USERS
app.get('/api/users', (req, res) => {
  res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
});

// GET USER BY ID
app.get('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: `მომხმარებელი ID-ით ${req.params.id} ვერ მოიძებნა`
    });
  }

  res.status(200).json({
    success: true,
    data: user
  });
});

// POST - CREATE USER
app.post('/api/users', (req, res) => {
  const { name, email, username, role, location, bio } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'სავალდებულო ველებია: name და email'
    });
  }

  const newUser = {
    id: nextUserId++,
    name,
    username: username || '',
    email,
    role: role || 'User',
    location: location || '',
    bio: bio || '',
    joinedAt: new Date().toISOString().split('T')[0]
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: 'მომხმარებელი წარმატებით დაემატა',
    data: newUser
  });
});

// PATCH - UPDATE USER BY ID
app.patch('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `მომხმარებელი ID-ით ${req.params.id} ვერ მოიძებნა`
    });
  }

  const allowedUpdates = ['name', 'username', 'email', 'role', 'location', 'bio'];
  const updates = req.body;
  const updateKeys = Object.keys(updates);

  if (updateKeys.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'განახლებისთვის გადმოცემული მონაცემები ცარიელია'
    });
  }

  updateKeys.forEach(key => {
    if (allowedUpdates.includes(key)) {
      users[userIndex][key] = updates[key];
    }
  });

  res.status(200).json({
    success: true,
    message: 'მომხმარებელი წარმატებით განახლდა',
    data: users[userIndex]
  });
});

// DELETE - DELETE USER BY ID
app.delete('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `მომხმარებელი ID-ით ${req.params.id} ვერ მოიძებნა`
    });
  }

  const deletedUser = users.splice(userIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: 'მომხმარებელი წარმატებით წაიშალა',
    data: deletedUser
  });
});

// ==========================================
// 2. PROJECTS CRUD ოპერაციები
// ==========================================

// GET ALL PROJECTS
app.get('/api/projects', (req, res) => {
  res.status(200).json({
    success: true,
    count: projects.length,
    data: projects
  });
});

// GET PROJECT BY ID
app.get('/api/projects/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const project = projects.find(p => p.id === id);

  if (!project) {
    return res.status(404).json({
      success: false,
      message: `პროექტი ID-ით ${req.params.id} ვერ მოიძებნა`
    });
  }

  res.status(200).json({
    success: true,
    data: project
  });
});

// POST - CREATE PROJECT
app.post('/api/projects', (req, res) => {
  const { name, description, technologies, status, year } = req.body;

  if (!name || !description) {
    return res.status(400).json({
      success: false,
      message: 'სავალდებულო ველებია: name და description'
    });
  }

  const newProject = {
    id: nextProjectId++,
    name,
    description,
    technologies: Array.isArray(technologies) ? technologies : [],
    status: status || 'Planning',
    year: year || new Date().getFullYear()
  };

  projects.push(newProject);

  res.status(201).json({
    success: true,
    message: 'პროექტი წარმატებით დაემატა',
    data: newProject
  });
});

// PATCH - UPDATE PROJECT BY ID
app.patch('/api/projects/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const projectIndex = projects.findIndex(p => p.id === id);

  if (projectIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `პროექტი ID-ით ${req.params.id} ვერ მოიძებნა`
    });
  }

  const allowedUpdates = ['name', 'description', 'technologies', 'status', 'year'];
  const updates = req.body;
  const updateKeys = Object.keys(updates);

  if (updateKeys.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'განახლებისთვის გადმოცემული მონაცემები ცარიელია'
    });
  }

  updateKeys.forEach(key => {
    if (allowedUpdates.includes(key)) {
      projects[projectIndex][key] = updates[key];
    }
  });

  res.status(200).json({
    success: true,
    message: 'პროექტი წარმატებით განახლდა',
    data: projects[projectIndex]
  });
});

// DELETE - DELETE PROJECT BY ID
app.delete('/api/projects/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const projectIndex = projects.findIndex(p => p.id === id);

  if (projectIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `პროექტი ID-ით ${req.params.id} ვერ მოიძებნა`
    });
  }

  const deletedProject = projects.splice(projectIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: 'პროექტი წარმატებით წაიშალა',
    data: deletedProject
  });
});

// ==========================================
// 3. SKILLS CRUD ოპერაციები
// ==========================================

// GET ALL SKILLS
app.get('/api/skills', (req, res) => {
  res.status(200).json({
    success: true,
    count: skills.length,
    data: skills
  });
});

// GET SKILL BY ID
app.get('/api/skills/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const skill = skills.find(s => s.id === id);

  if (!skill) {
    return res.status(404).json({
      success: false,
      message: `უნარი ID-ით ${req.params.id} ვერ მოიძებნა`
    });
  }

  res.status(200).json({
    success: true,
    data: skill
  });
});

// POST - CREATE SKILL
app.post('/api/skills', (req, res) => {
  const { category, items } = req.body;

  if (!category || !items) {
    return res.status(400).json({
      success: false,
      message: 'სავალდებულო ველებია: category და items'
    });
  }

  const newSkill = {
    id: nextSkillId++,
    category,
    items: Array.isArray(items) ? items : [items]
  };

  skills.push(newSkill);

  res.status(201).json({
    success: true,
    message: 'უნარი წარმატებით დაემატა',
    data: newSkill
  });
});

// PATCH - UPDATE SKILL BY ID
app.patch('/api/skills/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const skillIndex = skills.findIndex(s => s.id === id);

  if (skillIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `უნარი ID-ით ${req.params.id} ვერ მოიძებნა`
    });
  }

  const allowedUpdates = ['category', 'items'];
  const updates = req.body;
  const updateKeys = Object.keys(updates);

  if (updateKeys.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'განახლებისთვის გადმოცემული მონაცემები ცარიელია'
    });
  }

  updateKeys.forEach(key => {
    if (allowedUpdates.includes(key)) {
      skills[skillIndex][key] = updates[key];
    }
  });

  res.status(200).json({
    success: true,
    message: 'უნარი წარმატებით განახლდა',
    data: skills[skillIndex]
  });
});

// DELETE - DELETE SKILL BY ID
app.delete('/api/skills/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const skillIndex = skills.findIndex(s => s.id === id);

  if (skillIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `უნარი ID-ით ${req.params.id} ვერ მოიძებნა`
    });
  }

  const deletedSkill = skills.splice(skillIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: 'უნარი წარმატებით წაიშალა',
    data: deletedSkill
  });
});

// ==========================================
// სერვერის გაშვება
// ==========================================
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
