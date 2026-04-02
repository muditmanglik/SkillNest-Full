require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Course = require('./models/Course');

const seedUsers = [
  {
    name: 'Admin User',
    email: 'admin@skillnest.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    name: 'Test User',
    email: 'user@skillnest.com',
    password: 'user123',
    role: 'user',
  },
];

const seedCourses = [
  // Design
  {
    title: 'UI/UX Design Fundamentals',
    description:
      'Learn the core principles of user interface and experience design. Covers wireframing, prototyping, and Figma from scratch.',
    instructor: 'Sarah Mitchell',
    category: 'Design',
    duration: '4 weeks',
    price: 0,
    banner: '/images/banners/ui_ux.png',
    lessons: [
      { title: 'Introduction to UI/UX', duration: '45:00' },
      { title: 'User Research & Personas', duration: '1:15:00' },
      { title: 'Wireframing Basics', duration: '55:00' },
      { title: 'Prototyping in Figma', duration: '1:30:00' }
    ],
    requirements: ['Basic computer literacy', 'Figma account (Free)'],
    whatYouWillLearn: ['Design thinking process', 'Visual hierarchy principles', 'Interactive prototyping', 'UX research methods']
  },
  {
    title: 'Advanced Figma for Designers',
    description:
      'Take your Figma skills to the next level. Auto-layout, components, design systems, and handoff workflows covered in depth.',
    instructor: 'James Carter',
    category: 'Design',
    duration: '3 weeks',
    price: 29,
    banner: '/images/banners/figma_advanced.png',
    lessons: [
      { title: 'Mastering Auto Layout', duration: '1:10:00' },
      { title: 'Components & Variants', duration: '1:20:00' },
      { title: 'Building a Design System', duration: '2:15:00' }
    ],
    requirements: ['Basic Figma knowledge', 'Understanding of UI principles'],
    whatYouWillLearn: ['Advanced layout techniques', 'Reusable component libraries', 'Design-to-code handoff']
  },
  {
    title: 'Master AI Design',
    description:
      'Harness the power of AI in your design workflow. Learn to use Midjourney, DALL-E, and AI-powered plugins in Figma and Photoshop.',
    instructor: 'Alex Rivera',
    category: 'Design',
    duration: '4 weeks',
    price: 35,
    banner: '/images/banners/ai_design.png',
    lessons: [
      { title: 'AI in Creative Workflows', duration: '50:00' },
      { title: 'Prompt Engineering for Designers', duration: '1:45:00' },
      { title: 'AI-Enhanced Asset Creation', duration: '1:20:00' }
    ],
    requirements: ['Adobe Creative Cloud', 'Discord account'],
    whatYouWillLearn: ['Generative AI tools', 'Efficient prompt crafting', 'Workflow automation']
  },

  // Development
  {
    title: 'Full-Stack JavaScript with MERN',
    description:
      'Build production-ready web applications using MongoDB, Express, React, and Node.js. Includes authentication and deployment.',
    instructor: 'David Nguyen',
    category: 'Development',
    duration: '8 weeks',
    price: 49,
    banner: '/images/banners/mern_stack.png',
    lessons: [
      { title: 'Node.js & Express Basics', duration: '1:30:00' },
      { title: 'MongoDB Schema Design', duration: '1:15:00' },
      { title: 'React State Management', duration: '2:00:00' },
      { title: 'JWT Authentication', duration: '1:45:00' }
    ],
    requirements: ['Basic HTML/CSS', 'Fundamental JavaScript knowledge'],
    whatYouWillLearn: ['REST API development', 'Database modeling', 'Modern React hooks', 'Cloud deployment']
  },
  {
    title: 'Python for Beginners',
    description:
      'Start your programming journey with Python. Variables, loops, functions, and intro to data analysis with pandas.',
    instructor: 'Priya Sharma',
    category: 'Development',
    duration: '5 weeks',
    price: 0,
    banner: '/images/banners/python_beginner.png',
    lessons: [
      { title: 'Python Setup & Syntax', duration: '40:00' },
      { title: 'Data Structures in Python', duration: '1:10:00' },
      { title: 'Object Oriented Programming', duration: '1:50:00' }
    ],
    requirements: ['No prior coding experience'],
    whatYouWillLearn: ['Logic building', 'Pythonic code style', 'Introduction to automation scripts']
  },

  // Business
  {
    title: 'Digital Marketing Mastery',
    description:
      'Growth strategies, SEO, social media marketing, and paid ads. Learn how to grow any business online from zero.',
    instructor: 'Emma Wilson',
    category: 'Business',
    duration: '6 weeks',
    price: 39,
    banner: '/images/banners/marketing_mastery.png',
    lessons: [
      { title: 'Search Engine Optimization (SEO)', duration: '2:30:00' },
      { title: 'Paid Ad Campaigns', duration: '1:45:00' },
      { title: 'Content Strategy', duration: '1:15:00' }
    ],
    requirements: ['Basic marketing understanding', 'Social media accounts'],
    whatYouWillLearn: ['Traffic generation', 'Conversion rate optimization', 'Social media management']
  },
  {
    title: 'Startup Foundations',
    description:
      'Everything you need to launch a startup: ideation, validation, MVP building, and pitching to investors.',
    instructor: 'Michael Chen',
    category: 'Business',
    duration: '4 weeks',
    price: 19,
    banner: '/images/banners/startup_foundations.png',
    lessons: [
      { title: 'Idea Validation', duration: '1:00:00' },
      { title: 'Building an MVP', duration: '1:50:00' },
      { title: 'Pitch Deck Mastery', duration: '1:10:00' }
    ],
    requirements: ['Entrepreneurial mindset'],
    whatYouWillLearn: ['Lean startup methodology', 'Product-market fit', 'Fundraising strategies']
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    // Wipe existing data
    await User.deleteMany();
    await Course.deleteMany();
    console.log('Existing users and courses deleted');

    // Hash passwords manually (pre-save hook won't fire on insertMany)
    const hashedUsers = await Promise.all(
      seedUsers.map(async (u) => {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(u.password, salt);
        return { ...u, password: hashedPassword };
      })
    );

    await User.insertMany(hashedUsers);
    console.log('Seed users created');

    await Course.insertMany(seedCourses);
    console.log('Seed courses created');

    console.log('\n✅ Seeding complete!');
    console.log('   Admin  → admin@skillnest.com / admin123');
    console.log('   User   → user@skillnest.com  / user123');

    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  }
};

seed();
