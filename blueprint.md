# Lotto Number Recommendation Site Blueprint

## Overview

This is a simple web application that generates and displays random lottery numbers. The goal is to provide a clean, modern, and user-friendly experience.

## Project Outline

### Style and Design

*   **Layout:** A centered, clean layout that is mobile-responsive.
*   **Color Palette:** A modern and vibrant color scheme.
*   **Typography:** Clear and readable fonts.
*   **Iconography:** Icons will be used to enhance the user experience.
*   **Visual Effects:** Subtle animations and shadows will be used to create a "lifted" feel for interactive elements.

### Features

*   **Lottery Number Generation:** Generate 6 unique random numbers between 1 and 45.
*   **Number Display:** Display the generated numbers in a visually appealing way.
*   **Interactive Button:** A button to generate a new set of numbers.
*   **Web Component:** The lottery number display will be a self-contained Web Component.

## Current Plan

1.  **Modify `index.html`:** Update the HTML structure to include a title, a container for the lottery numbers, and a "Generate" button.
2.  **Modify `style.css`:** Apply modern CSS to style the page, including a responsive layout, custom fonts, and animations.
3.  **Modify `main.js`:**
    *   Create a `<lotto-numbers>` Web Component to encapsulate the number display logic.
    *   Implement the lottery number generation logic.
    *   Add an event listener to the "Generate" button.
