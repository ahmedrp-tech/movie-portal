let isDarkTheme = localStorage.getItem('theme') === 'dark';

// Apply the theme on page load
function applyTheme() {
document.body.classList.remove('theme-light', 'theme-dark');
document.body.classList.add(isDarkTheme ? 'theme-dark' : 'theme-light');
updateThemeButton();
}

// Toggle the theme and save to localStorage
function toggleTheme() {
isDarkTheme = !isDarkTheme;
localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light');
applyTheme();
}

// Update the theme toggle button text
function updateThemeButton() {
const themeButton = document.getElementById('themeToggle');
if (themeButton) {
    themeButton.innerHTML = `<i class="fas fa-moon mr-1"></i>${isDarkTheme ? 'Light Mode' : 'Dark Mode'}`;
    themeButton.onclick = toggleTheme; // Ensure the button triggers toggleTheme
}
}

function validateField(field, message) {
if (!field.value.trim()) {
    alert(message);
    field.focus();
    return false;
}
return true;
}

function validateEmail(email) {
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailPattern.test(email.value)) {
    alert('Please enter a valid email address!');
    email.focus();
    return false;
}
return true;
}

function validatePassword(password) {
if (password.value.length < 8) {
    alert('Password must be at least 8 characters long!');
    password.focus();
    return false;
}
if (!/[0-9]/.test(password.value) || !/[a-zA-Z]/.test(password.value)) {
    alert('Password must contain both letters and numbers!');
    password.focus();
    return false;
}
return true;
}

function validateRating(rating) {
const value = parseInt(rating.value);
if (isNaN(value) || value < 1 || value > 10) {
    alert('Rating must be a number between 1 and 10!');
    rating.focus();
    return false;
}
return true;
}

function logout() {
localStorage.removeItem('loggedInUser');
window.location.href = 'login.html';
}

function updateNavbar() {
const loggedInUser = localStorage.getItem('loggedInUser');
const loginLink = document.getElementById('loginLink');
const registerLink = document.getElementById('registerLink');
const logoutLink = document.getElementById('logoutLink');
const subscriptionLink = document.getElementById('subscriptionLink');
if (loggedInUser) {
    if (loginLink) loginLink.style.display = 'none';
    if (registerLink) registerLink.style.display = 'none';
    if (logoutLink) logoutLink.style.display = 'inline-block';
    if (subscriptionLink) subscriptionLink.style.display = 'inline-block';
} else {
    if (loginLink) loginLink.style.display = 'inline-block';
    if (registerLink) registerLink.style.display = 'inline-block';
    if (logoutLink) logoutLink.style.display = 'none';
    if (subscriptionLink) subscriptionLink.style.display = 'none';
}
}

let movies = JSON.parse(localStorage.getItem('movies')) || [
{
    id: 1,
    title: "The Matrix",
    genre: "Sci-Fi",
    rating: 8.7,
    releaseYear: 1999,
    image: "images/matrix.png",
    description: "A hacker discovers a mysterious reality.",
    cast: "Keanu Reeves, Laurence Fishburne",
    trailer: "https://www.youtube.com/embed/vKQi3bBA1y8",
    type: "Movie"
},
{
    id: 2,
    title: "Inception",
    genre: "Thriller",
    rating: 8.8,
    releaseYear: 2010,
    image: "images/inception.png",
    description: "A thief enters dreams to steal secrets.",
    cast: "Leonardo DiCaprio, Joseph Gordon-Levitt",
    trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
    type: "Movie"
},
{
    id: 3,
    title: "The Shawshank Redemption",
    genre: "Drama",
    rating: 9.3,
    releaseYear: 1994,
    image: "images/shawshank.png",
    description: "A story of hope and redemption.",
    cast: "Tim Robbins, Morgan Freeman",
    trailer: "https://www.youtube.com/embed/6hB3S9bIaco",
    type: "Movie"
},
{
    id: 4,
    title: "Titanic",
    genre: "Romance",
    rating: 7.9,
    releaseYear: 1997,
    image: "images/titanic.png",
    description: "A love story on the ill-fated Titanic.",
    cast: "Leonardo DiCaprio, Kate Winslet",
    trailer: "https://www.youtube.com/embed/2e-eXJ6HgkQ",
    type: "Movie"
},
{
    id: 5,
    title: "The Dark Knight",
    genre: "Action",
    rating: 9.0,
    releaseYear: 2008,
    image: "images/dark-knight.png",
    description: "Batman faces the Joker in Gotham.",
    cast: "Christian Bale, Heath Ledger",
    trailer: "https://www.youtube.com/embed/EXeTwQWrcwY",
    type: "Movie"
},
{
    id: 6,
    title: "Avatar",
    genre: "Sci-Fi",
    rating: 7.8,
    releaseYear: 2009,
    image: "images/avatar.png",
    description: "A marine explores the world of Pandora.",
    cast: "Sam Worthington, Zoe Saldana",
    trailer: "https://www.youtube.com/embed/5PSNL1qE6VY",
    type: "Movie"
},
{
    id: 7,
    title: "Stranger Things",
    genre: "Sci-Fi",
    rating: 8.7,
    releaseYear: 2016,
    image: "images/stranger-things.png",
    description: "A group of kids uncover supernatural mysteries in their town.",
    cast: "Millie Bobby Brown, Finn Wolfhard",
    trailer: "https://www.youtube.com/embed/b9EkMc79ZSU",
    type: "TV Show"
},
{
    id: 8,
    title: "Breaking Bad",
    genre: "Drama",
    rating: 9.5,
    releaseYear: 2008,
    image: "images/breaking-bad.png",
    description: "A chemistry teacher turns into a drug producer.",
    cast: "Bryan Cranston, Aaron Paul",
    trailer: "https://www.youtube.com/embed/HhesaQXLuRY",
    type: "TV Show"
}
];

function saveMovies() {
localStorage.setItem('movies', JSON.stringify(movies));
}

function getUserWatchlist() {
const loggedInUser = localStorage.getItem('loggedInUser');
if (!loggedInUser) return [];
let userWatchlists = JSON.parse(localStorage.getItem('userWatchlists')) || {};
return userWatchlists[loggedInUser] || [];
}

function saveUserWatchlist(watchlist) {
const loggedInUser = localStorage.getItem('loggedInUser');
if (!loggedInUser) return;
let userWatchlists = JSON.parse(localStorage.getItem('userWatchlists')) || {};
userWatchlists[loggedInUser] = watchlist;
localStorage.setItem('userWatchlists', JSON.stringify(userWatchlists));
}

document.getElementById('subscribeBtn')?.addEventListener('click', () => {
const loggedInUser = localStorage.getItem('loggedInUser');
if (loggedInUser) {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === loggedInUser);
    user.isSubscribed = true;
    localStorage.setItem('users', JSON.stringify(users));
    alert('Subscribed successfully!');
    document.getElementById('subscriptionStatus').innerHTML = '<p class="text-success">You are already subscribed to Premium!</p>';
    document.getElementById('subscribeBtn').style.display = 'none';
} else {
    alert('Please log in to subscribe!');
    window.location.href = 'login.html';
}
});

document.getElementById('contactForm')?.addEventListener('submit', (e) => {
e.preventDefault();
const name = document.getElementById('name').value;
const email = document.getElementById('email').value;
const message = document.getElementById('message').value;

if (!validateField(document.getElementById('name'), 'Please enter your name!') ||
    !validateEmail(document.getElementById('email')) ||
    !validateField(document.getElementById('message'), 'Please enter your message!')) {
    return;
}

let messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
messages.push({ name, email, message, date: new Date().toISOString() });
localStorage.setItem('contactMessages', JSON.stringify(messages));

alert('Message sent successfully!');
document.getElementById('contactForm').reset();
});

// Apply theme and update navbar on page load
document.addEventListener('DOMContentLoaded', () => {
applyTheme();
updateNavbar();
});
