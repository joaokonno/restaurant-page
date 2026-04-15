import {greeting} from "./greeting.js";
import "./styles.css";
import home from './home.js';
import menu from './menu.js';

const homeBtn = document.getElementById('homeBtn');
const menuBtn = document.getElementById('menuBtn');
const aboutBtn = document.getElementById('aboutBtn');
const content = document.getElementById('content');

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
})

console.log(greeting);