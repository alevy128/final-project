const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;

dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/api/poses', async (req, res) => {
    const result = await fetch('https://yoga-api-nzy4.onrender.com/v1/categories');
    const data = await result.json();
    const poses = [];
    data.forEach(cat => {
        cat.poses.forEach(pose => {
            poses.push(pose);
        });
    });
    res.json(poses);
});

app.get('/api/myflow', async (req, res) => {
    const { data, error } = await supabase.from('saved_poses').select('*');
    if (error) {
        res.statusCode = 500;
        res.send(error);
    } else {
        res.json(data);
    }
});

app.post('/api/savepose', async (req, res) => {
    const pose_id = req.body.pose_id;
    const pose_name = req.body.pose_name;
    const pose_url = req.body.pose_url;
    const pose_description = req.body.pose_description;
    const { data, error } = await supabase.from('saved_poses').insert({ pose_id: pose_id, pose_name: pose_name, pose_url: pose_url, pose_description: pose_description }).select();
    if (error) {
        res.statusCode = 500;
        res.send(error);
    } else {
        res.json(data);
    }
});

app.listen(port, () => {
    console.log(`App is available on port: ${port}`);
});
