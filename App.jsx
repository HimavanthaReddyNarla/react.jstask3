import './App.css'

const teamMembers = [
  {
    id: 1,
    name: 'Narla Himavanth Reddy',
    email: 'narla.himavanth@email.com',
    age: 23,
    city: 'Hyderabad',
    role: 'Frontend Developer',
    experience: '2 years',
    skills: ['React', 'JavaScript', 'CSS'],
    status: 'Available',
  },
  {
    id: 2,
    name: 'purna patel',
    email: 'purna.patel@email.com',
    age: 31,
    city: 'Bengaluru',
    role: 'UI/UX Designer',
    experience: '7 years',
    skills: ['Figma', 'Prototyping', 'User Research'],
    status: 'Busy',
  },
  {
    id: 3,
    name: 'Rohan Iyer',
    email: 'rohan.iyer@email.com',
    age: 26,
    city: 'Delhi',
    role: 'Full Stack Developer',
    experience: '4 years',
    skills: ['Node.js', 'Express', 'MongoDB'],
    status: 'Available',
  },
  {
    id: 4,
    name: 'Neha Singh',
    email: 'neha.singh@email.com',
    age: 29,
    city: 'Hyderabad',
    role: 'Project Manager',
    experience: '6 years',
    skills: ['Leadership', 'Agile', 'Planning'],
    status: 'On Leave',
  },
  {
    id: 5,
    name: 'Kabir Khan',
    email: 'kabir.khan@email.com',
    age: 33,
    city: 'Pune',
    role: 'Data Analyst',
    experience: '8 years',
    skills: ['SQL', 'Python', 'Power BI'],
    status: 'Available',
  },
]

function UserCard({ user }) {
  return (
    <article className="user-card">
      <div className="card-header">
        <div className="avatar">{user.name.charAt(0)}</div>
        <div>
          <h2>{user.name}</h2>
          <p className="role">{user.role}</p>
        </div>
        <span className={`status status-${user.status.toLowerCase().replace(' ', '-')}`}>
          {user.status}
        </span>
      </div>

      <div className="user-details">
        <div className="detail-row">
          <span>Email</span>
          <strong className="email">{user.email}</strong>
        </div>
        <div className="detail-row">
          <span>Age</span>
          <strong>{user.age}</strong>
        </div>
        <div className="detail-row">
          <span>City</span>
          <strong>{user.city}</strong>
        </div>
        <div className="detail-row">
          <span>Experience</span>
          <strong>{user.experience}</strong>
        </div>
      </div>

      <div className="skills-box">
        <h3>Skills</h3>
        <div className="skills-list">
          {user.skills.map((skill) => (
            <span key={skill} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

function App() {
  const availableMembers = teamMembers.filter((user) => user.status === 'Available').length

  return (
    <div className="app-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">People at work</p>
          <h1>Meet the team.</h1>
          <p className="intro">A quick view of the people, skills, and experience behind the work.</p>
        </div>
        <div className="header-stats" aria-label="Team summary">
          <div className="stat">
            <strong>{teamMembers.length}</strong>
            <span>Team members</span>
          </div>
          <div className="stat accent-stat">
            <strong>{availableMembers}</strong>
            <span>Available now</span>
          </div>
        </div>
      </header>

      <main>
        <div className="section-heading">
          <h2>Team directory</h2>
          <span>01 / 05</span>
        </div>
        <div className="users-grid">
        {teamMembers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
        </div>
      </main>
    </div>
  )
}

export default App
