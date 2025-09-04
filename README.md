# Precision Farming AI

![HERE AND NOW AI Logo](https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png)

An AI-powered application to provide optimized irrigation and fertilization recommendations for farmers, enhancing crop productivity and promoting sustainable agriculture. This tool leverages the power of the Google Gemini API to deliver data-driven insights through a user-friendly interface.

---

## ✨ Key Features

*   **Dynamic AI Recommendations:** Get tailored advice for irrigation and fertilization based on crop type, soil type, location, and farm size.
*   **Standard & Advanced Modes:**
    *   **Standard Mode:** Provides core recommendations for immediate action.
    *   **Advanced Mode:** Delivers a comprehensive analysis including pest/disease risk, yield prediction, soil health reports, sustainability scores, and crop rotation suggestions.
*   **Interactive Dashboards:**
    *   **Main Dashboard:** An overview with simulated live conditions, core recommendations, and advanced analytics.
    *   **Crop Insights:** Detailed information about the selected crop, its ideal growing conditions, and common pests.
    *   **Climate Analysis:** A 7-day weather forecast with a visual temperature chart.
    *   **Growth Opportunities:** AI-suggested alternative crops suitable for your farm's conditions.
*   **AI Image Generator:** Visualize your ideal farm or crop conditions by simply describing what you want to see.
*   **Conversational AI Assistant:** Chat with "Caramel," an AI assistant, to ask follow-up questions about your farm's analysis and recommendations.
*   **Responsive & Modern UI:** A clean, intuitive, and mobile-friendly interface built with React and Tailwind CSS.

---

## 🛠️ Technologies Used

*   **Frontend:** [React](https://reactjs.org/), [TypeScript](https://www.typescriptlang.org/)
*   **AI Model:** [Google Gemini API](https://ai.google.dev/) via `@google/genai`
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components:** [react-switch](https://github.com/markusenglund/react-switch)

---

## ⚙️ Setup and Installation

This project is designed to run directly in a browser that supports ES modules, without a complex build setup.

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/precision-farming-ai.git
    cd precision-farming-ai
    ```

2.  **Set up environment variables:**
    The application requires a Google Gemini API key to function. This key is expected to be available in the execution environment. For local development or deployment, you will need to configure this.

    For example, if running in a Node.js-based static server environment, you could use a `.env` file.
    
    *   Get your API key from [Google AI Studio](https://makersuite.google.com/).
    *   Create a file named `.env` in the root of your project.
    *   Add your API key to the `.env` file:

    ```
    API_KEY=your_google_api_key_here
    ```

3.  **Run the application locally:**
    You can serve the project files using any simple static web server.

    **Using `serve` (Node.js):**
    ```bash
    # Install serve globally if you haven't already
    npm install -g serve

    # Run the server from the project root
    serve .
    ```

    **Using Python:**
    ```bash
    # For Python 3
    python -m http.server
    ```
    Open your browser and navigate to the local address provided (e.g., `http://localhost:3000` or `http://localhost:8000`).

---

## 📖 How to Use

1.  Open the application in your browser.
2.  You will be presented with the **Farm Details** form.
3.  Fill in the standard fields: **Crop Type**, **Soil Type**, **Farm Size**, and **Location**.
4.  For a more detailed analysis, toggle the switch to **Advanced** mode and fill in the additional fields.
5.  Click the **"Get Recommendations"** button.
6.  The AI will process your data, and you will be taken to the main dashboard.
7.  Use the **sidebar** on the left to navigate between different dashboards:
    *   **Dashboard:** Main overview.
    *   **Crop Insights:** Details on your selected crop.
    *   **Climate Analysis:** Weather forecast.
    *   **Growth Opportunities:** Alternative crop ideas.
    *   **AI Generator:** Create farm-related images.
    *   **AI Assistant:** Chat with the AI for more info.
8.  To start over, click the **"Analyze Another Farm"** button at the bottom.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to open an issue or submit a pull request.

1.  **Fork** the project.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  **Commit** your changes (`git commit -m 'Add some AmazingFeature'`).
4.  **Push** to the branch (`git push origin feature/AmazingFeature`).
5.  Open a **Pull Request**.

---

## 📄 License

This project is licensed under the MIT License.

---

## 📧 Contact

Developed by **Shalini [AI products engineering team]** at **HERE AND NOW AI**.

*   **Website:** [hereandnowai.com](https://hereandnowai.com)
*   **LinkedIn:** [@hereandnowai](https://www.linkedin.com/company/hereandnowai/)
*   **GitHub:** [@hereandnowai](https://github.com/hereandnowai)
