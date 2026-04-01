# 🌐 1. WHAT IS THE WEB?

The **web** is made of 3 core technologies:

| Technology | Purpose          |
| ---------- | ---------------- |
| HTML       | Structure 🧱     |
| CSS        | Styling 🎨       |
| JavaScript | Functionality ⚙️ |

👉 Think of it like a house:

* HTML = walls
* CSS = paint/design
* JavaScript = electricity (makes things work)

---

# 🧱 2. HTML (STRUCTURE)

## 📌 What is HTML?

HTML uses **tags** to structure content.

---

## 🏗️ Basic Structure

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Page</title>
</head>
<body>
    <h1>Hello</h1>
</body>
</html>
```

---

## 🔖 Common Tags (VERY IMPORTANT)

### 📝 Text

```html
<h1>Heading</h1>
<p>Paragraph</p>
<b>Bold</b>
<i>Italic</i>
```

---

### 🔗 Links

```html
<a href="https://example.com">Click</a>
```

---

### 🖼️ Images

```html
<img src="image.jpg" alt="description">
```

---

### 📋 Lists

```html
<ul>
    <li>Item</li>
</ul>

<ol>
    <li>Step</li>
</ol>
```

---

### 📦 Containers

```html
<div>Block</div>
<span>Inline</span>
```

---

### 📥 Forms

```html
<form>
    <input type="text">
    <input type="password">
    <button>Submit</button>
</form>
```

---

## 🧠 Attributes

```html
<input id="name" class="input-box" placeholder="Enter name">
```

| Attribute | Meaning |
| --------- | ------- |
| id        | Unique  |
| class     | Group   |
| src       | File    |
| href      | Link    |

---

# 🎨 3. CSS (STYLING)

## 📌 What is CSS?

CSS styles HTML elements.

---

## 🔗 Ways to Insert CSS (IMPORTANT 🔥)

### 1. External CSS (BEST ✅)

```html
<link rel="stylesheet" href="style.css">
```

---

### 2. Internal CSS

```html
<style>
    body { background: black; }
</style>
```

---

### 3. Inline CSS (NOT recommended ❌)

```html
<p style="color:red;">Hello</p>
```

---

## 🎯 CSS Syntax

```css
selector {
    property: value;
}
```

---

## 🔍 Selectors (VERY IMPORTANT)

### 1. Tag Selector

```css
p {
    color: blue;
}
```

👉 Targets ALL `<p>` tags

---

### 2. Class Selector (🔥 MOST USED)

```css
.box {
    background: red;
}
```

👉 Used in HTML:

```html
<div class="box"></div>
```

---

## ❓ WHY USE CLASS?

* Reusable 🔁
* Can style MANY elements
* Cleaner code

---

## ❓ WHY "." FOR CLASS?

In CSS:

* `.` = class
* `#` = id

```css
.box {}   /* class */
#header {} /* id */
```

👉 Because CSS needs to **distinguish types of selectors**

---

## 🆚 Why NOT like `input` or `header`?

```css
input {
    border: 1px solid black;
}
```

👉 This targets ALL inputs ❌ (not flexible)

But:

```css
.input-box {
    border: 1px solid black;
}
```

👉 Only selected ones ✅

---

## 🎨 Common Properties

```css
color: red;
background: black;
margin: 10px;
padding: 10px;
border: 1px solid white;
display: flex;
```

---

## 📐 Layout (IMPORTANT)

### Flexbox

```css
.container {
    display: flex;
    justify-content: center;
    align-items: center;
}
```

---

# ⚙️ 4. JAVASCRIPT (FUNCTIONALITY)

## 📌 What is JavaScript?

JavaScript makes websites **interactive**.

---

## 🔗 Ways to Insert JS

### 1. External (BEST ✅)

```html
<script src="script.js"></script>
```

---

### 2. Internal

```html
<script>
    alert("Hello");
</script>
```

---

### 3. Inline

```html
<button onclick="alert('Hi')">Click</button>
```

---

## 🧠 Basic Concepts

### Variables

```javascript
let name = "Thabang";
```

---

### Functions

```javascript
function greet() {
    alert("Hello!");
}
```

---

### Events

```html
<button onclick="greet()">Click</button>
```

---

## 🔍 DOM (VERY IMPORTANT 🔥)

```javascript
document.getElementById("title").innerText = "Changed";
```

👉 Access and change HTML

---

## 📦 Example

```javascript
function showName() {
    let name = document.getElementById("input").value;
    alert(name);
}

alert("Hello Thabang!");

let result = confirm("Do you want to continue?");

if (result) {
    alert("You clicked OK");
} else {
    alert("You clicked Cancel");
}

let name = prompt("Enter your name:");

alert("Hello " + name);
```

---

# 📏 5. RULES (IMPORTANT FOR EXAMS + REAL PROJECTS)

## HTML Rules

* Always close tags
* Use semantic tags
* Use `alt` in images

---

## CSS Rules

* Avoid inline CSS
* Use classes for reuse
* Keep styles separate

---

## JavaScript Rules

* Keep JS in separate file
* Use clear function names
* Avoid mixing HTML + JS too much

---

# ⚠️ COMMON MISTAKES

* ❌ Mixing CSS and HTML badly
* ❌ Using only IDs instead of classes
* ❌ Forgetting file paths
* ❌ Not linking JS/CSS properly
