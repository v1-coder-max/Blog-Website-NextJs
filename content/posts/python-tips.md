---
title: 7 Python Tips I Wish I Knew Earlier
date: 2025-08-22
excerpt: Handy tricks to write cleaner Python.
published: true
tags: [python, tips]
---

1. **Use list comprehensions**  
   Write compact loops in a single line instead of multiple lines.

   ```python
   squares = [x*x for x in range(10)]
   print(squares)  # [0, 1, 4, 9, ...]
   ```

2. **Leverage `enumerate`, `zip`, and `items()`**  
   Iterate elegantly with built-in helpers.

   ```python
   names = ["Aditi", "Rohan", "Sara"]
   for i, name in enumerate(names, start=1):
       print(i, name)

   scores = [90, 85, 78]
   for name, score in zip(names, scores):
       print(f"{name}: {score}")

   student = {"name": "Aditi", "age": 21}
   for key, value in student.items():
       print(key, value)
   ```

3. **Prefer f-strings over concatenation**  
   Cleaner, more readable string formatting.

   ```python
   age = 21
   name = "Rohan"
   print(f"My name is {name} and I am {age} years old.")
   ```

4. **Use `with` for file handling**  
   It automatically closes files, reducing bugs.

   ```python
   with open("data.txt", "r") as f:
       content = f.read()
       print(content)
   ```

5. **Unpack variables smartly**  
   Use tuple unpacking to swap or assign values easily.

   ```python
   a, b = 5, 10
   a, b = b, a  # swap values
   print(a, b)  # 10 5
   ```

6. **Use `*args` and `**kwargs` in functions\*\*  
   Make functions flexible for many inputs.

   ```python
   def greet(*names, **info):
       for name in names:
           print(f"Hello {name}")
       print(info)

   greet("Aditi", "Rohan", city="Jaipur", lang="Python")
   ```

7. **Use virtual environments**  
   Keep projects isolated and dependencies clean.
   ```bash
   python -m venv venv
   source venv/bin/activate   # Linux / Mac
   venv\Scripts\activate      # Windows
   ```
   Inside the environment, you can safely install project-specific packages.
