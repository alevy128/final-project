let allPoses = [];
let chart = null;

async function loadPoses() {
    try {
        const res = await fetch('/api/poses');
        const data = await res.json();
        allPoses = data;
        showPoses(data);
        showChart(data);
        fillFilter(data);
    } catch {}
}
loadPoses();

document.getElementById('search').addEventListener('input', filterPoses);
document.getElementById('filter').addEventListener('change', filterPoses);

function showPoses(list) {
    const posesGrid = document.getElementById('posesGrid');
    posesGrid.innerHTML = '';

    list.forEach(pose => {
        const card = document.createElement('div');
        card.className = 'posecard';

        const image = document.createElement('img');
        image.src = pose.url_svg;

        const title = document.createElement('h3');
        title.innerHTML = pose.english_name;

        const category = document.createElement('p');
        category.innerHTML = pose.category_name;

        const description = document.createElement('p');
        description.innerHTML = pose.pose_description;

        const btn = document.createElement('button');
        btn.innerHTML = '+ Save';
        btn.addEventListener('click', () => savePose(pose.id, pose.english_name, pose.url_svg, pose.pose_description));

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(category);
        card.appendChild(description);
        card.appendChild(btn);
        posesGrid.appendChild(card);
    });
}

async function savePose(id, name, url, description) {
    try {
        await fetch('/api/savepose', {
            method: 'POST',
            body: JSON.stringify({ pose_id: id, pose_name: name, pose_url: url, pose_description: description }),
            headers: { 'Content-Type': 'application/json' }
        });
        alert(name + ' saved to My Flow!');
    } catch {}
}

function showChart(poses) {
    const counts = {};
    poses.forEach(pose => {
        if (counts[pose.category_name]) {
            counts[pose.category_name]++;
        } else {
            counts[pose.category_name] = 1;
        }
    });

    const labels = [];
    const nums = [];
    for (let key in counts) {
        labels.push(key);
        nums.push(counts[key]);
    }

    if (chart) chart.destroy();
    const ctx = document.getElementById('myChart').getContext('2d');
    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Poses per Category',
                data: nums,
                backgroundColor: 'lightcoral',
                borderColor: 'teal',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true
        }
    });
}

function fillFilter(poses) {
    const dropdown = document.getElementById('filter');
    const seen = {};
    poses.forEach(pose => {
        if (!seen[pose.category_name]) {
            seen[pose.category_name] = true;
            const opt = document.createElement('option');
            opt.value = pose.category_name;
            opt.innerHTML = pose.category_name;
            dropdown.appendChild(opt);
        }
    });
}

function filterPoses() {
    const value = document.getElementById('search').value.toLowerCase();
    const category = document.getElementById('filter').value;
    const shown = [];

    allPoses.forEach(pose => {
        if (pose.english_name.toLowerCase().includes(value) && (category === 'all' || pose.category_name === category)) {
            shown.push(pose);
        }
    });

    showPoses(shown);
}
