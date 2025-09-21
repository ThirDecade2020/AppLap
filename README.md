# Favorite Color Worldwide Ranking

## Overview
Welcome to the **Favorite Color Worldwide Ranking** project! This is a fully offline application that allows 
users to submit their favorite colors and view a leaderboard of the top 10 most popular colors. The entire 
application runs locally on your hardware, ensuring total control, privacy, and no reliance on external services.

## Key Features
- **Offline Operation**: No internet connection required.
- **Local Data Storage**: Uses SQLite for storing favorite color data.
- **Simple Interface**: User-friendly HTML/CSS/JavaScript frontend.
- **API Endpoints**:
  - `/api/submit-color`: Submit a favorite color.
  - `/api/leaderboard`: Retrieve the top 10 favorite colors.
- **Full Autonomy**: Host and manage your application entirely on your own hardware.

## Benefits
- **Cost Savings**: No need to pay for online services or cloud hosting.
- **Enhanced Privacy**: Data is stored locally, ensuring privacy and security.
- **Reliability**: Avoid slow and glitchy online AI chat interfaces by running everything locally.
- **Customization**: Easily modify the application to fit your specific needs.

## Getting Started

### Prerequisites
- macOS 26 (Apple M3 Max, 48 GB RAM, ~926 GB SSD)
- Pre-installed Qwen-2.5-coder:32B LLM (offline)
- Bash and Vim for development

### Installation Steps

1. **Clone the Repository**:
    ```bash
    git clone https://github.com/yourusername/favorite-colors-app.git
    cd favorite-colors-app
    ```

2. **Install Node.js and npm**:
    If not already installed, you can install Node.js using Homebrew:

    ```bash
    brew install node
    ```

3. **Initialize the Project**:
    Install the required packages.

    ```bash
    npm init -y
    npm install express sqlite3
    ```

4. **Set Up SQLite Database**:
    Create and initialize the SQLite database.

    ```bash
    sqlite3 public/data.db < setup.sql
    ```

5. **Start the Server**:
    Run the server to start the application.

    ```bash
    node server.js
    ```

### Usage

1. **Access the Application**:
    Open your web browser and go to `http://localhost:5000`.

2. **Submit a Favorite Color**:
    - Enter a color in the input field.
    - Click "Submit" to add your favorite color to the database.

3. **View Leaderboard**:
    The leaderboard will automatically update with the top 10 most popular colors.

## Screenshots

![Favorite Color Submission](screenshots/favorite-color-submission.png)
*Submitting a favorite color*

![Leaderboard](screenshots/leaderboard.png)
*Viewing the top 10 favorite colors*

## Customization
You can easily customize the application to suit your needs. Here are some ideas:
- Modify the frontend design using HTML/CSS.
- Add more features, such as user authentication or additional data fields.
- Extend the API with new endpoints.

## Support
If you have any questions or need assistance, feel free to reach out via GitHub issues or contact us directly.

## License
This project is licensed under the [MIT License](LICENSE).

---

### Additional Sections (Optional)

#### Contributing
We welcome contributions from the community. Please follow these steps to contribute:
1. Fork the repository.
2. Create a new branch for your feature (`git checkout -b feature/your-feature`).
3. Commit your changes (`git commit -am 'Add some feature'`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Open a pull request.

#### Authors
- [Your Name](https://github.com/yourusername)
```

