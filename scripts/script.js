// Firebase config (your actual config)
const firebaseConfig = {
  apiKey: "AIzaSyARVd3sueJezePILYkI1CUfFfQsUA03Fxc",
  authDomain: "jobs-in-northern-cape.firebaseapp.com",
  projectId: "jobs-in-northern-cape",
  storageBucket: "jobs-in-northern-cape.firebasestorage.app",
  messagingSenderId: "620540821945",
  appId: "1:620540821945:web:ac800532c9eb1e14dbb668",
  measurementId: "G-C8X0HKCPV8"
};

// Initialize Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Login
document.getElementById('login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    try {
        await signInWithEmailAndPassword(auth, email, password);
        window.location.href = 'dashboard.html';
    } catch (error) {
        document.getElementById('error').textContent = 'Login failed.';
    }
});

// Auth check
onAuthStateChanged(auth, (user) => {
    if (!user && window.location.pathname.includes('dashboard.html')) {
        window.location.href = 'login.html';
    }
});

// Logout
document.getElementById('logout')?.addEventListener('click', () => signOut(auth).then(() => window.location.href = 'login.html'));

// Load jobs on dashboard
async function loadJobs() {
    const jobsList = document.getElementById('jobs-list');
    if (!jobsList) return;
    jobsList.innerHTML = '';
    try {
        const querySnapshot = await getDocs(collection(db, "jobs"));
        querySnapshot.forEach((doc) => {
            const job = doc.data();
            const jobItem = document.createElement('div');
            jobItem.className = 'job-card';
            jobItem.innerHTML = `
                <h3>${job.title}</h3>
                <button onclick="editJob('${doc.id}')">Edit</button>
                <button onclick="deleteJob('${doc.id}')">Delete</button>
            `;
            jobsList.appendChild(jobItem);
        });
    } catch (error) {
        console.error('Error loading jobs:', error);
        jobsList.innerHTML = '<p>Error loading jobs.</p>';
    }
}

// Add job button event
const addJobBtn = document.getElementById('add-job-btn');
if (addJobBtn) {
    console.log('Add Job button found'); // Debug log
    addJobBtn.addEventListener('click', () => {
        console.log('Add Job button clicked'); // Debug log
        const modal = document.getElementById('job-modal');
        if (modal) {
            modal.style.display = 'block';
            document.getElementById('job-form').reset();
        } else {
            console.error('Modal not found');
        }
    });
} else {
    console.error('Add Job button not found');
}

// Cancel button event
document.getElementById('cancel')?.addEventListener('click', () => {
    document.getElementById('job-modal').style.display = 'none';
});

// Add/Edit job form
document.getElementById('job-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const jobData = {
        title: document.getElementById('title').value,
        company: document.getElementById('company').value,
        location: document.getElementById('location').value,
        description: document.getElementById('description').value,
        date: document.getElementById('date').value
    };
    try {
        await addDoc(collection(db, "jobs"), jobData);
        document.getElementById('job-modal').style.display = 'none';
        loadJobs();
    } catch (error) {
        console.error('Error adding job:', error);
    }
});

// Edit job (placeholder)
function editJob(id) {
    alert('Edit functionality not implemented yet. Use Firebase Console for now.');
}

// Delete job
async function deleteJob(id) {
    if (confirm('Delete this job?')) {
        try {
            await deleteDoc(doc(db, "jobs", id));
            loadJobs();
        } catch (error) {
            console.error('Error deleting job:', error);
        }
    }
}

// Load on dashboard
if (window.location.pathname.includes('dashboard.html')) {
    document.addEventListener('DOMContentLoaded', loadJobs);
}