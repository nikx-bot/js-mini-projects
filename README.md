# JS Mini Projects

Two beginner-friendly JavaScript projects built with **vanilla HTML, CSS, and JavaScript** — no frameworks, no build tools, just open in a browser.

---

## Projects

### 1. Background Color Changer
**`project1-bg-changer/`**

An interactive color-picking app that changes the page background in real time.

**Features**
- 12 preset color swatches with smooth transition animation
- Native color-picker wheel for any color
- Manual hex input (`#rrggbb`) with live validation
- Random color generator
- Click-to-reapply color history (last 20 colors)
- Perceived-brightness detection (auto light/dark label text)

**Tech concepts covered**
- DOM manipulation (`getElementById`, `querySelector`)
- Event listeners (`click`, `input`)
- CSS transitions & dynamic inline styles
- Hex color parsing & brightness calculation

---

### 2. User Registration Form with Database Storage
**`project2-registration/`**

A complete registration form that validates input and stores records in an in-memory "database" rendered as a live table.

**Features**
- Fields: first name, last name, email, phone, date of birth, gender, country, password + confirm
- Real-time field-level validation with inline error messages
- Password strength indicator (5 levels: empty → weak → fair → good → strong)
- Show / hide password toggle
- In-memory DB module (`db.js`) simulating insert / getAll / delete / clear
- Live records table with delete-per-row and clear-all
- Toast notifications for every action
- XSS-safe HTML escaping on all user input

**Tech concepts covered**
- Form validation (required fields, regex, password rules)
- Module pattern (IIFE) for DB and Validator separation of concerns
- Event delegation for dynamically rendered rows
- DOM rendering / innerHTML updates

---

## File Structure

```
js-mini-projects/
├── README.md
│
├── project1-bg-changer/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
└── project2-registration/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        ├── db.js          ← in-memory database module
        ├── validation.js  ← form validation module
        └── app.js         ← main controller
```

---

## How to Run

No installation or server needed.

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/js-mini-projects.git
   cd js-mini-projects
   ```

2. Open either project directly in your browser:
   ```bash
   # macOS
   open project1-bg-changer/index.html
   open project2-registration/index.html

   # Windows
   start project1-bg-changer/index.html
   start project2-registration/index.html

   # Linux
   xdg-open project1-bg-changer/index.html
   xdg-open project2-registration/index.html
   ```

   Or use the **Live Server** extension in VS Code for auto-reload on save.

---

## How to Push to GitHub

```bash
# 1. Initialise git (only once)
git init
git add .
git commit -m "Initial commit: BG changer + registration form"

# 2. Create a repo on GitHub, then link it
git remote add origin https://github.com/YOUR_USERNAME/js-mini-projects.git
git branch -M main
git push -u origin main
```

---

## Browser Support

Works in all modern browsers (Chrome, Firefox, Edge, Safari).  
No polyfills required.

---

## License

MIT — free to use, modify, and distribute.
