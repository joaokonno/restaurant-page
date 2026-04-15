import {greeting} from "./greeting.js";
import "./styles.css";
import home from './home.js';
import menu from './menu.js';
import about from './about.js';

const homeBtn = document.getElementById('homeBtn');
const menuBtn = document.getElementById('menuBtn');
const aboutBtn = document.getElementById('aboutBtn');
const content = document.getElementById('content');

const h1 = document.createElement('h1');
h1.textContent = "Restaurant";
content.append(h1);

homeBtn.addEventListener('click', () => {
    content.textContent = '';
    home();
})

menuBtn.addEventListener('click', () => {
    content.textContent = '';
    menu();
})

aboutBtn.addEventListener('click', () => {
    content.textContent = '';
    about();
})

console.log(greeting);