async function submitColor() {
        const color = document.getElementById('colorInput').value;
        if (color) {
            try {
                const response = await fetch('/api/submit-color', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ color })
                });
                if (response.ok) {
                    alert('Color submitted successfully!');
                    document.getElementById('colorInput').value = '';
                    updateLeaderboard();
                } else {
                    alert('Error submitting color');
                }
            } catch (error) {
                console.error(error);
                alert('An error occurred');
            }
        }
    }

    async function updateLeaderboard() {
        try {
            const response = await fetch('/api/leaderboard');
            if (response.ok) {
                const colors = await response.json();
                const leaderboard = document.getElementById('leaderboard');
                leaderboard.innerHTML = '';
                colors.forEach(color => {
                    const li = document.createElement('li');
                    const colorBox = document.createElement('div');
                    colorBox.className = 'color-box';
                    colorBox.style.backgroundColor = color.color;
                    li.appendChild(colorBox);
                    li.appendChild(document.createTextNode(`${color.color}: ${color.count}`));
                    leaderboard.appendChild(li);
                });
            } else {
                console.error('Error fetching leaderboard');
            }
        } catch (error) {
            console.error(error);
        }
    }

    // Initial update of the leaderboard
    updateLeaderboard();
