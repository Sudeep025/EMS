# Employee Management System (EMS)

A modern, responsive web application built with React, Vite, and Tailwind CSS for managing employee tasks and monitoring team performance.

## 🚀 Features

### Admin Features
- **Task Management**: Create, assign, and track tasks for employees
- **Team Overview**: Monitor all employee task progress with analytics
- **Real-time Updates**: See task status changes in real-time
- **Filtering & Sorting**: Filter employees by task status and sort by various criteria
- **Performance Analytics**: Track completion rates and productivity metrics

### Employee Features
- **Task Dashboard**: View assigned tasks with status indicators
- **Task Actions**: Accept, complete, or mark tasks as failed
- **Progress Tracking**: Monitor personal task statistics
- **Modern UI**: Beautiful, responsive interface with smooth animations

### General Features
- **Authentication**: Secure login system with role-based access
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Real-time Updates**: Changes reflect immediately across the application
- **Data Persistence**: All data stored in localStorage for demo purposes
- **Modern UI/UX**: Glassmorphism design with smooth transitions

## 🛠️ Tech Stack

- **Frontend**: React 19.1.0
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS 4.1.11
- **State Management**: React Context API
- **Icons**: Heroicons (SVG)
- **Font**: Inter (Google Fonts)

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ems
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🔑 Demo Credentials

### Admin Access
- **Email**: admin@me.com
- **Password**: 123

### Employee Access
- **Email**: employee1@example.com
- **Password**: 123

Additional employee accounts:
- employee2@example.com (Password: 123)
- employee3@example.com (Password: 123)
- employee4@example.com (Password: 123)
- employee5@example.com (Password: 123)

## 🎯 Usage

### For Administrators
1. Log in with admin credentials
2. Create new tasks using the "Create New Task" form
3. Assign tasks to specific employees
4. Monitor team performance in the "Team Overview" section
5. Use filters and sorting to analyze team productivity

### For Employees
1. Log in with employee credentials
2. View your task dashboard with statistics
3. Accept new tasks when assigned
4. Mark tasks as complete or failed
5. Track your progress with visual indicators

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   └── Login.jsx          # Authentication component
│   ├── Dashboard/
│   │   ├── AdminDashboard.jsx # Admin interface
│   │   └── EmployeeDashboard.jsx # Employee interface
│   ├── TaskList/
│   │   ├── TaskList.jsx       # Main task container
│   │   ├── NewTask.jsx        # New task card
│   │   ├── AcceptTask.jsx     # Active task card
│   │   ├── CompleteTask.jsx   # Completed task card
│   │   └── FailedTask.jsx     # Failed task card
│   └── other/
│       ├── Header.jsx         # Navigation header
│       ├── CreateTask.jsx     # Task creation form
│       ├── AllTask.jsx        # Team overview table
│       └── TaskListNumbers.jsx # Statistics cards
├── context/
│   └── AuthProvider.jsx       # Global state management
├── utils/
│   └── localStorage.jsx       # Data persistence utilities
└── App.jsx                    # Main application component
```

## 🎨 Design Features

- **Glassmorphism**: Modern glass-like UI elements
- **Gradient Backgrounds**: Beautiful color transitions
- **Smooth Animations**: Hover effects and transitions
- **Responsive Grid**: Adaptive layouts for all screen sizes
- **Color-coded Status**: Visual indicators for different task states
- **Interactive Elements**: Engaging buttons and form controls

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🚀 Future Enhancements

- Backend integration with REST API
- Real-time notifications
- File upload for task attachments
- Advanced reporting and analytics
- User profile management
- Team collaboration features
- Email notifications
- Task templates
- Time tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- React team for the amazing framework
- Vite team for the fast build tool
- Tailwind CSS for the utility-first CSS framework
- Heroicons for the beautiful icons
