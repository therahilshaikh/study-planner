
# 📚 Study Planner & Progress Tracker

A responsive React application designed to help students organize their study schedules, track completed sessions, and visualize their progress over time. 

Built with modern React practices, this tool combines task management with visual data insights to keep learners motivated and on track.

## ✨ Features

- **Study Plan Management**: Schedule upcoming study sessions with specific subjects, topics, dates, and durations.
- **Progress Tracking**: Easily mark planned sessions as complete or delete them. 
- **Interactive Dashboard**:
  - View high-level metrics (Total Hours, Total Sessions, Completed, Pending).
  - **Pie Chart**: Visualizes the distribution of time spent across different subjects.
  - **Line Chart**: Tracks study hours logged over time to identify consistency.
- **Seamless Navigation**: Multi-page layout (Dashboard, Planner, Progress) powered by React Router.

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) (Bootstrapped with [Vite](https://vitejs.dev/))
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing**: [React Router v6](https://reactrouter.com/)
- **State Management**: React Context API
- **Data Visualization**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

Follow these instructions to get a local copy of the project up and running on your machine.

### Prerequisites

You will need to have Node.js and npm (Node Package Manager) installed.
- [Download Node.js](https://nodejs.org/)

### Installation

1. **Clone the repository** (or download the source code):
```bash
git clone https://github.com/therahilshaikh/study-planner.git
cd study-planner
```


2. **Install the dependencies**:
```bash
npm install
```


3. **Start the development server**:
```bash
npm run dev
```


4. **Open the app**:
Open your browser and navigate to `http://localhost:5173` (or the port provided in your terminal).

## 📂 Project Structure

```text
study-planner/
├── public/
├── src/
│   ├── context/
│   │   └── StudyContext.jsx    # Global state management and dummy data
│   ├── pages/
│   │   ├── Dashboard.jsx       # Charts and high-level metrics
│   │   ├── Planner.jsx         # Form to add sessions and list of upcoming tasks
│   │   └── Progress.jsx        # History log of completed study sessions
│   ├── App.jsx                 # Main layout, sidebar navigation, and routing
│   ├── index.css               # Tailwind CSS imports
│   └── main.jsx                # React application entry point
├── index.html
├── package.json
└── vite.config.js              # Vite & Tailwind v4 configuration

```
