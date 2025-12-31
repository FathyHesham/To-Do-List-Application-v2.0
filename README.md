# 📝 To-Do List Application — v2.0

A modern and scalable **To-Do List Application** rebuilt using **TypeScript** with a clean, modular architecture.

This version focuses on **code quality**, **maintainability**, and **best practices** such as Object-Oriented Programming (OOP), Generics, and proper project structure.

---

## 📸 Screenshots

### 📸💻 Laptop View

![To-Do List Application Screenshot 1 Laptop](asset/Laptop.jpeg)

### 📸📟 Tablet View

![To-Do List Application Screenshot 2 Tablet](asset/Tablet.jpeg)

### 📸📱 Phone View

![To-Do List Application Screenshot 2 Phone](asset/Phone.jpeg)

---

## 🚀 Live Demo — v2.0

- 🔗 **Live Demo:**  <https://fathyhesham.github.io/To-Do-List-Application-v2.0/>

---

## 🚀 Live Demo & Repository — v1.0

- 🔗 **Live Demo:**  <https://fathyhesham.github.io/TO-DO-List-Application-v1.0/>
- 🔗 **Repository:**  <https://github.com/FathyHesham/TO-DO-List-Application-v1.0>

---

## 📦 Project Versions

### 🔹 v1.0 — Initial Release

- Built with **Vanilla JavaScript**
- Basic DOM manipulation
- Core to-do functionality
- Single-file structure

### 🔹 v2.0 — Refactored & Enhanced Version (Current)

- Rebuilt using **TypeScript**
- Applied **OOP principles**
- Used **Classes & Generics**
- Modular file structure
- Improved scalability and readability

---

## 🧠 What’s New in Version 2?

✔ Migration from JavaScript to **TypeScript**  
✔ Strong typing with **Interfaces & Type Aliases**  
✔ Clean architecture (Business Logic ≠ UI ≠ DOM)  
✔ Modular file-based structure  
✔ Usage of **Generics** for safe DOM access  
✔ Maintainable & scalable codebase  

---

## 🏗️ Project Architecture

```plaintext
TO-DO-List-Application-v2.0/
│
├── index.html
├── README.md
├── tsconfig.json
│
├── assets/
│   ├── images
│
├── css/
│   └── style.css
│
├── src/
│   ├── types/               
│   │   └── task.types.ts
│   │
│   ├── dom/                 
│   │   └── DOMElements.ts
│   │
│   ├── services/            
│   │   └── StorageService.ts
│   │
│   ├── core/                
│   │   └── TaskManager.ts
│   │
│   ├── ui/                  
│   │   └── UIRender.ts
│   │
│   ├── app/                 
│   │   └── ToDoApp.ts
│   │
│   └── index.ts             
│
└── .gitignore
````

---

## ✨ Features

- ➕ Add new tasks
- 📅 Set due dates
- 🎯 Priority levels (High / Medium / Low)
- ✅ Mark tasks as completed
- 🗑 Delete tasks
- 💾 Persistent data using LocalStorage
- 🧠 Clean separation between logic & UI

---

## 🛠️ Technologies Used

- **TypeScript**
  *(Type Aliases – Interfaces – Generics – OOP – Modules – ES6+)*
- **HTML5**
- **CSS3**
- **JavaScript (compiled from TypeScript)**
- **LocalStorage API**
- **Font Awesome Icons**

---

## 🎯 Technical Highlights

- Strong typing with `Interfaces` & `Type Aliases`
- Generic DOM selector utility
- Object-Oriented Programming (OOP) principles
- Business logic isolated from UI
- Event delegation for better performance
- Defensive programming (null safety)
- Easily testable and extendable code

---

## ⚙️ Installation & Setup

### 1️⃣ Prerequisites

Make sure you have the following installed:

- **Node.js (LTS)**
  [https://nodejs.org/](https://nodejs.org/)

Verify installation:

```bash
node -v
npm -v
```

---

### 2️⃣ Install TypeScript (Global)

```bash
npm install -g typescript
```

Verify:

```bash
tsc -v
```

---

### 3️⃣ Clone the Repository

```bash
git clone https://github.com/FathyHesham/TO-DO-List-Application-v2.0.git
cd TO-DO-List-Application-v2.0
```

---

### 4️⃣ Compile TypeScript

```bash
tsc
```

- Source files are located in `src/`
- Compiled JavaScript output is generated based on `tsconfig.json`

---

### 5️⃣ Run the Website

#### 🔹 Option 1: Open Directly

Open `index.html` in your browser.

#### 🔹 Option 2: Local Development Server (Recommended)

Using VS Code:

- Install **Live Server** extension
- Right-click `index.html`
- Select **Open with Live Server**

Or via terminal:

```bash
npm install -g live-server
live-server
```

---

## 📈 Future Improvements

- Filters & search
- Dark mode
- Drag & drop support
- Unit testing
- React / Angular version

---

## 👨‍💻 Author

**Fathy Hesham**
Machine Learning Engineer & Front-End Developer

- 🔗 GitHub: [https://github.com/FathyHesham](https://github.com/FathyHesham)
- 🔗 LinkedIn: [https://www.linkedin.com/in/fathy-hesham/](https://www.linkedin.com/in/fathy-hesham/)
- 🔗 Portfolio: [https://fathyhesham.github.io/My-Portfolio/](https://fathyhesham.github.io/My-Portfolio/)
- 📧 Email: [fathyhesham2001@gmail.com](mailto:fathyhesham2001@gmail.com)

---

⭐ If you like the project, don’t forget to star the repository!
