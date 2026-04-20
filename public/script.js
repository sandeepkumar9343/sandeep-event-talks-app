document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const categorySearchInput = document.getElementById('categorySearch');

    const fetchSchedule = async (category = '') => {
        scheduleContainer.innerHTML = '<p>Loading schedule...</p>';
        try {
            const url = category ? `/api/talks?category=${encodeURIComponent(category)}` : '/api/talks';
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const scheduleItems = await response.json();
            renderSchedule(scheduleItems);
        } catch (error) {
            console.error('Error fetching schedule:', error);
            scheduleContainer.innerHTML = `<p>Failed to load schedule. Please try again later. (${error.message})</p>`;
        }
    };

    const renderSchedule = (items) => {
        scheduleContainer.innerHTML = ''; // Clear previous content
        if (items.length === 0) {
            scheduleContainer.innerHTML = '<p>No talks found for this category.</p>';
            return;
        }

        items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('schedule-item');
            if (item.type === 'break') {
                itemElement.classList.add('break');
                itemElement.innerHTML = `
                    <p class="time">${item.startTime} - ${item.endTime}</p>
                    <h2>${item.title}</h2>
                `;
            } else {
                itemElement.innerHTML = `
                    <p class="time">${item.startTime} - ${item.endTime}</p>
                    <h2>${item.title}</h2>
                    <p class="speakers">Speaker(s): ${item.speakers.join(', ')}</p>
                    <p class="category">Category: ${item.category.join(', ')}</p>
                    <p>${item.description}</p>
                `;
            }
            scheduleContainer.appendChild(itemElement);
        });
    };

    // Event listener for search input
    categorySearchInput.addEventListener('input', (event) => {
        fetchSchedule(event.target.value.trim());
    });

    // Initial fetch of the schedule
    fetchSchedule();
});
