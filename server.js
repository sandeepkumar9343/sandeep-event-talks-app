const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Sample talk data
const talksData = [
  {
    id: 'talk1',
    title: 'Introduction to WebAssembly',
    speakers: ['Alice Smith'],
    category: ['Web Development', 'Performance'],
    duration: 60,
    description: 'An overview of WebAssembly and its applications in modern web development.'
  },
  {
    id: 'talk2',
    title: 'Machine Learning with TensorFlow.js',
    speakers: ['Bob Johnson', 'Carol White'],
    category: ['Machine Learning', 'JavaScript'],
    duration: 60,
    description: 'Explore how to build and deploy machine learning models directly in the browser using TensorFlow.js.'
  },
  {
    id: 'talk3',
    title: 'Containerization with Docker and Kubernetes',
    speakers: ['David Green'],
    category: ['DevOps', 'Cloud'],
    duration: 60,
    description: 'A deep dive into containerization best practices with Docker and orchestration with Kubernetes.'
  },
  {
    id: 'talk4',
    title: 'Modern CSS Techniques',
    speakers: ['Eve Black'],
    category: ['Web Development', 'UI/UX'],
    duration: 60,
    description: 'Discover the latest CSS features, including Grid, Flexbox, and custom properties, to create stunning UIs.'
  },
  {
    id: 'talk5',
    title: 'Building Scalable APIs with GraphQL',
    speakers: ['Frank Blue'],
    category: ['Backend', 'API'],
    duration: 60,
    description: 'Learn how GraphQL can improve your API development workflow and create more efficient data fetching.'
  },
  {
    id: 'talk6',
    title: 'Cybersecurity for Developers',
    speakers: ['Grace Grey'],
    category: ['Security', 'Best Practices'],
    duration: 60,
    description: 'Essential cybersecurity principles and practices every developer should know.'
  }
];

// Function to calculate the event schedule
function calculateSchedule(talks) {
  const schedule = [];
  let currentTime = new Date('2026-04-20T10:00:00'); // Event starts at 10:00 AM

  talks.forEach((talk, index) => {
    // Add talk
    const talkStartTime = new Date(currentTime);
    currentTime.setMinutes(currentTime.getMinutes() + talk.duration);
    const talkEndTime = new Date(currentTime);

    schedule.push({
      type: 'talk',
      ...talk,
      startTime: talkStartTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      endTime: talkEndTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    });

    // Add transition if not the last talk
    if (index < talks.length - 1) {
      if (index === 2) { // After the 3rd talk, there's a lunch break
        currentTime.setMinutes(currentTime.getMinutes() + 10); // 10 min transition before lunch
        const lunchStartTime = new Date(currentTime);
        currentTime.setMinutes(currentTime.getMinutes() + 60); // 1 hour lunch
        const lunchEndTime = new Date(currentTime);
        schedule.push({
          type: 'break',
          id: 'lunch',
          title: 'Lunch Break',
          duration: 60,
          startTime: lunchStartTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          endTime: lunchEndTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        });
      } else {
        currentTime.setMinutes(currentTime.getMinutes() + 10); // 10 min transition
      }
    }
  });

  return schedule;
}

const fullSchedule = calculateSchedule(talksData);

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to get talks
app.get('/api/talks', (req, res) => {
  const categoryFilter = req.query.category;
  let filteredSchedule = fullSchedule;

  if (categoryFilter) {
    filteredSchedule = fullSchedule.filter(item =>
      item.type === 'talk' && item.category.some(cat => cat.toLowerCase().includes(categoryFilter.toLowerCase()))
    );
  }
  res.json(filteredSchedule);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
