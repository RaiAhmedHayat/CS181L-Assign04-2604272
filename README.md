# Student Password Strength Checker

**Course:** CS-181L Application of ICT Lab (Assignment 04)
**Student:** Rai Ahmed Hayat
**Roll Number:** 2604272

## About
A simple webpage that checks a sample password using HTML, CSS and JavaScript (DOM).

## How it works
1. Enter your name and a sample password.
2. Click **Check Strength**. A click event listener in `script.js` reads both values with `document.getElementById(...).value`.
3. The result appears in the `#resultMessage` paragraph:
   - Either field empty: red message asking for both name and password.
   - Password shorter than 8 characters: orange "Weak Password" message.
   - Password of 8 or more characters: green "Strong Password! Good job, <name>." message.

## Files
- `password_checker.html` - page structure and form
- `script.js` - DOM logic
- `README.md` - this file
