import React from 'react';

function EditSession() {
  return (
    <div>
      <h2>Edit Study Session</h2>

      <form>
        <input type="text" placeholder="Subject" />
        <br /><br />

        <input type="text" placeholder="Topic" />
        <br /><br />

        <input type="date" />
        <br /><br />

        <input type="time" />
        <br /><br />

        <button type="submit">Update Session</button>
      </form>
    </div>
  );
}

export default EditSession;