# BidJS React Integration

This project demonstrates how to embed BidJS into a React application using Vite.

## Setup

1.  **Project Initialization**: Created using `npm create vite@latest` with React template.
2.  **Configuration**: BidJS configuration and scripts were added to `index.html` head section.
    -   Client ID: `demonstration`
    -   Server: `hove`
    -   Region: `eu-west-2`
3.  **Layout**: `App.jsx` was modified to include:
    -   A navigation bar with BidJS hooks (Login, My Sales, etc.).
    -   The required `bidjs` container `<div>`s (`#bidlogix-modal` and `#bidjs`).
4.  **Styling**: `App.css` provides a dark-mode modern aesthetic.

## Running

1.  Install dependencies (if not already):
    ```bash
    npm install
    ```
2.  Start the development server:
    ```bash
    npm run dev
    ```
3.  Open [http://localhost:5173](http://localhost:5173) in your browser.

## Notes on React Integration

-   The BidJS script is loaded in `index.html`.
-   The containers are rendered by React in `App.jsx`.
-   Since BidJS modifies the DOM directly, the containers are treated as "black boxes" by React.
-   If BidJS fails to render, ensure the script in `index.html` loaded correctly and the divs with ids `bidjs` and `bidlogix-modal` are present in the DOM.
