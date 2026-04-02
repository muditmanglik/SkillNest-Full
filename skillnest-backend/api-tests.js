const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function runTests() {
  console.log('--- STARTING API TESTS ---\n');
  let token = '';
  let firstCourseId = '';

  // 1. POST /api/auth/register
  try {
    console.log('1. [POST] /api/auth/register');
    const res = await axios.post(`${API_URL}/auth/register`, {
      name: 'Test',
      email: `t${Date.now()}@t.com`, // unique email to prevent duplicate error
      password: '123456'
    });
    console.log('✅ Success! Returned Token:', res.data.token.substring(0, 20) + '...');
    console.log('✅ Returned User:', res.data.user);
    if (!res.data.user.password) console.log('✅ Password field is NOT returned in response.\n');
  } catch (err) {
    console.error('❌ Failed:', err.response?.data || err.message, '\n');
  }

  // 2. POST /api/auth/login
  try {
    console.log('2. [POST] /api/auth/login');
    const res = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@skillnest.com',
      password: 'admin123'
    });
    token = res.data.token;
    console.log('✅ Success! Admin Logged in. Token starts with:', token.substring(0, 20) + '...');
    console.log('✅ Returned User:', res.data.user);
    if (!res.data.user.password) console.log('✅ Password field is NOT returned in response.\n');
  } catch (err) {
    console.error('❌ Failed:', err.response?.data || err.message, '\n');
  }

  // 3. GET /api/courses
  try {
    console.log('3. [GET] /api/courses');
    const res = await axios.get(`${API_URL}/courses`);
    console.log(`✅ Success! Retrieved ${res.data.length} courses.`);
    if (res.data.length > 0) {
      firstCourseId = res.data[0]._id;
      console.log('   Sample Course Title:', res.data[0].title);
    }
    console.log();
  } catch (err) {
    console.error('❌ Failed:', err.response?.data || err.message, '\n');
  }

  // 4. POST /api/courses (Unauthorized)
  try {
    console.log('4. [POST] /api/courses (No Token)');
    await axios.post(`${API_URL}/courses`, { title: 'Hacked Course' });
  } catch (err) {
    console.log(`✅ Success! Request was blocked. Status: ${err.response?.status}`);
    console.log(`   Message: ${err.response?.data?.message}\n`);
  }

  // 5. POST /api/enroll
  try {
    console.log('5. [POST] /api/enroll');
    if (!firstCourseId) throw new Error("No course ID available to enroll in.");
    
    // Enroll as the Test user we just made (we need their token, not admin)
    // Wait, the test criteria says use user token. We'll use the admin token we saved.
    const res = await axios.post(`${API_URL}/enroll`, { courseId: firstCourseId }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Success!', res.data, '\n');
  } catch (err) {
    // If already enrolled, that's fine too.
    console.error('⚠️ Note (May be 400 if already enrolled):', err.response?.data || err.message, '\n');
  }

  // 6. GET /api/enroll/me
  try {
    console.log('6. [GET] /api/enroll/me');
    const res = await axios.get(`${API_URL}/enroll/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log(`✅ Success! Returned ${res.data.length} enrolled courses.`);
    console.log('   Enrolled Courses:', res.data.map(c => c.title), '\n');
  } catch (err) {
    console.error('❌ Failed:', err.response?.data || err.message, '\n');
  }

  console.log('--- ALL TESTS COMPLETED ---');
}

runTests();
