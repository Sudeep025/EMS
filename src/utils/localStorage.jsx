

const employees = [
  {
    "id": 1,
    "firstname": "Aarav",
    "email": "employee1@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Fix Login Bug",
        "description": "Resolve user login issue on mobile.",
        "date": "2025-09-16",
        "category": "Development",
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Update Docs",
        "description": "Add API usage examples to documentation.",
        "date": "2025-09-15",
        "category": "Documentation",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Write Unit Tests",
        "description": "Increase code coverage for payment module.",
        "date": "2025-09-14",
        "category": "Testing",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ],
    "taskSummary": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    }
  },
  {
    "id": 2,
    "firstname": "Vihaan",
    "email": "employee2@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Design Dashboard UI",
        "description": "Create wireframes for analytics dashboard.",
        "date": "2025-09-17",
        "category": "Design",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Refactor Code",
        "description": "Improve readability of authentication module.",
        "date": "2025-09-13",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Fix Navbar Bug",
        "description": "Resolve navbar collapse issue in small screens.",
        "date": "2025-09-12",
        "category": "Bug Fix",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ],
    "taskSummary": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    }
  },
  {
    "id": 3,
    "firstname": "Ishaan",
    "email": "employee3@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Client Meeting",
        "description": "Discuss requirements with client A.",
        "date": "2025-09-16",
        "category": "Management",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Prepare Report",
        "description": "Monthly progress report for stakeholders.",
        "date": "2025-09-14",
        "category": "Documentation",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ],
    "taskSummary": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    }
  },
  {
    "id": 4,
    "firstname": "Kabir",
    "email": "employee4@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Database Optimization",
        "description": "Optimize queries for faster load times.",
        "date": "2025-09-13",
        "category": "Database",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      },
      {
        "title": "Add Notifications",
        "description": "Implement notification system for users.",
        "date": "2025-09-15",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ],
    "taskSummary": {
      "active": 1,
      "newTask": 1,
      "completed": 0,
      "failed": 1
    }
  },
  {
    "id": 5,
    "firstname": "Advait",
    "email": "employee5@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Security Audit",
        "description": "Perform audit of authentication system.",
        "date": "2025-09-18",
        "category": "Security",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Deploy Update",
        "description": "Deploy version 2.1 to production servers.",
        "date": "2025-09-16",
        "category": "DevOps",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Fix Email Bug",
        "description": "Resolve issue with email verification system.",
        "date": "2025-09-14",
        "category": "Bug Fix",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ],
    "taskSummary": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    }
  }
];


const admin = [
  {
    "admin": {
      "id": 1,
      "email": "admin@example.com",
      "password": "123"
    }
  }
];


export const setLocalStorage = () =>{
localStorage.setItem('employees',JSON.stringify(employees))
localStorage.setItem('admin',JSON.stringify(admin))

}
export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

   return{employees,admin}
}