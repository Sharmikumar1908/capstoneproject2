import React from 'react';

function Dashboard() {
  return (
    <div>
      <h2>Smart Study Planner</h2>

      <h3>My Dashboard</h3>

      <p>Total Study Sessions: 5</p>
      <p>Completed Sessions: 3</p>
      <p>Pending Sessions: 2</p>

      <h3>My Study Sessions</h3>

      <ul>
        <li>Java - Completed</li>
        <li>Python - Pending</li>
        <li>HTML - Completed</li>
        <li>CSS - Pending</li>
        <li>JavaScript - Completed</li>
      </ul>
    </div>
  );
}

export default Dashboard;