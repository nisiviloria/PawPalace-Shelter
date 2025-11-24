        // Pet data
        const pets = [
            { id: 1, category: 'cats', image: '1.jpg' },
            { id: 2, category: 'cats', image: '3.jpg' },
            { id: 3, category: 'birds', image: '6.jpg' },
            { id: 4, category: 'dogs', image: '2.jpg' },
            { id: 5, category: 'dogs', image: '4.jpg' },
            { id: 6, category: 'dogs', image: '5.jpg' },
            { id: 7, category: 'birds', image: '7.jpg' },
            { id: 8, category: 'birds', image: '8.jpg' },
            { id: 9, category: 'birds', image: '9.jpg' },
            { id: 10, category: 'fish', image: '10.jpg' },
            { id: 11, category: 'fish', image: '13.jpg' },
            { id: 12, category: 'reptiles', image: '11.jpg' },
            { id: 13, category: 'reptiles', image: '12.jpg' },
            { id: 14, category: 'bunny', image: '14.jpg' },
            { id: 15, category: 'bunny', image: '15.jpg' }
        ];

        let currentFilter = 'all';
        let selectedPet = null;

        // Initialize
        function init() {
            renderPets();
            setupFilters();
        }

        // Render pets
        function renderPets() {
            const grid = document.getElementById('petGrid');
            const filteredPets = currentFilter === 'all' 
                ? pets 
                : pets.filter(pet => pet.category === currentFilter);

            grid.innerHTML = filteredPets.map(pet => `
                <div class="pet-card" data-category="${pet.category}">
                    <img src="${pet.image}" alt="Pet" class="pet-image">
                    <div class="pet-info">
                        <button class="adopt-btn" onclick="openAdoptForm(${pet.id})">
                            Adopt Me
                        </button>
                    </div>
                </div>
            `).join('');
        }

        // Setup filters
        function setupFilters() {
            const filterBtns = document.querySelectorAll('.filter-btn');
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    currentFilter = btn.dataset.filter;
                    renderPets();
                });
            });
        }

        // Open adoption form
        function openAdoptForm(petId) {
            selectedPet = petId;
            document.getElementById('adoptModal').style.display = 'block';
        }

        // Open donate form
        function openDonateForm() {
            document.getElementById('donateModal').style.display = 'block';
        }

        // Close modal
        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.style.display = 'none';
            }
        }

        // Submit adoption
        function submitAdoption(event) {
            event.preventDefault();
            showNotification('Application submitted successfully! We will contact you soon. 🎉');
            closeModal('adoptModal');
            document.getElementById('adoptionForm').reset();
        }

        // Submit donation
        function submitDonation(event) {
            event.preventDefault();
            showNotification('Thank you for your generous donation! ❤️');
            closeModal('donateModal');
            document.getElementById('donateForm').reset();
        }

        // Show notification
        function showNotification(message) {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.style.display = 'block';
            setTimeout(() => {
                notification.style.display = 'none';
            }, 4000);
        }

        // Toggle FAQ
        function toggleFAQ(element) {
            const answer = element.nextElementSibling;
            const icon = element.querySelector('span:last-child');
            
            // Close all other FAQs
            document.querySelectorAll('.faq-answer').forEach(item => {
                if (item !== answer) {
                    item.classList.remove('active');
                    item.previousElementSibling.querySelector('span:last-child').textContent = '+';
                }
            });
            
            // Toggle current FAQ
            answer.classList.toggle('active');
            icon.textContent = answer.classList.contains('active') ? '−' : '+';
        }
         function toggleMenu() {
        document.querySelector('.navbar').classList.toggle('active');
    }
function submitDonation(event) {
    event.preventDefault();

    // Hide donation form modal
    closeModal('donateModal');

    // Show payment QR modal
    openModal('paymentModal');

    // Optional: Notification
    showNotification("Almost done! Scan the QR code to complete your donation.");
}

function openModal(id) {
    document.getElementById(id).style.display = 'block';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.innerText = message;
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

        // Initialize on load
        init();