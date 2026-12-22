import React from 'react';

function AddSession() {
  return (
    <div>
      <h2>Add Study Session</h2>

      <form>
        <input type="text" placeholder="Subject" required />
        <br /><br />

        <input type="text" placeholder="Topic" required />
        <br /><br />

        <input type="date" required />
        <br /><br />

        <input type="time" required />
        <br /><br />

        <button type="submit">Add Session</button>
      </form>
    </div>
  );
}

export default AddSession;