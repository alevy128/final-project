# Developer Manual!

### How to install

1. Clone the repo and run: npm install

2. Create a .env file with your Supabase information.

3. Next create a table called "saved_poses" with the following columns: id, pose_id, pose_name, pose_url, pose_description, and created_at.

### How to run

1. Run: npm start

2. Go to http://localhost:3000

### API

1. GET /api/poses: gets all poses from the yoga API

2. GET /api/myflow: gets the saved poses from the database

3. POST /api/savepose: saves a pose to the database, body: { pose_id, pose_name }

### Bugs

1. No way to delete poses from My Flow 
2. Saving the same pose twice will add it twice

### Future plans

1. Adding user accounts 
2. Adding a delete button on My Flow
