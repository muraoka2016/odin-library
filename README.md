# 📚 Odin Library

A beautiful, responsive web application designed to manage a personal book collection. This project is part of **The Odin Project's** JavaScript curriculum, focusing on Object-Oriented Programming concepts, DOM manipulation, and state management.

---

## 📸 Screenshots

Below is a preview of the interactive medieval-parchment styled dashboard:

<div style="display: flex; flex-direction: column; align-items: center; text-align: center;">
  <img src="./img/odin-library-desktop.png" alt="Odin Library Dashboard Preview" width="100%" style="border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.15);"/>
  
  <p style="margin-top: 10px;"><em>Interactive dashboard showing the book catalog, read status toggles, and entry form modal.</em></p>
</div>

---

## ✨ Features

- **Add New Books:** Open a clean modal interface to record a book's Title, Author, Page Count, and Publication Year.
- **Dynamic Card Generation:** Books are rendered as elegant, custom cards utilizing CSS Grid with explicit row sizing to ensure perfect alignment regardless of content volume.
- **Interactive "Chameleon" Buttons:** Alternating read status visually via smart state-based CSS toggles (**Read** vs. **Not Read**).
- **Safe Deletion:** Remove specific books instantly using dynamic data-attribute tracking.
- **Defensive Programming:** Built using strict ES6 Class syntax and scoped `currentTarget` event listeners to prevent common DOM target bubbling bugs.

## 🛠️ Tech Stack & Concepts Applied

- **HTML5:** Semantic layout structure, customized modal dialogs, and native checkbox elements.
- **CSS3:** Advanced Grid (grid-template-columns), radial gradients, seamless transparent parchment textures, and micro-interactions/animations (hover/active physics).
- **Vanilla JavaScript (ES6+):**
  - **Object-Oriented Programming (OOP):** Modular code encapsulation with modern class structures.
  - **Array Methods:** Dynamic content streaming via .forEach(), item removal via .splice(), and logic inversion with the boolean NOT (!) operator.
  - **DOM Manipulation:** High-performance template-based element creation minimizing boilerplate code.

## 🚀 How to Run the Project Locally

1. Clone the repository:
   git clone https://github.com/muraoka2016/odin-library.git

2. Navigate into the folder:
   cd odin-library

3. Open the project:
   Simply double-click the index.html file or use a local server extension like Live Server in VS Code.

## 📝 Reflection & Learning Outcomes

Developing this library provided deep insights into separating **data states** from the **visual layer (UI)**. By enforcing the paradigm that the DOM is simply a reflection of the myLibrary array, state synchronization issues were completely mitigated. Additionally, mastering e.currentTarget over e.target ensured bulletproof event bubbling protection when scaling inner-button elements.

---

<p style="text-align: center;">Built with 🛠️ and ☕ as part of the Odin Project Journey.</p>
