# HRMS Lite - Human Resource Management System

A modern, full-stack Human Resource Management System built with React and Django. This application provides essential HR functionalities including employee management and attendance tracking.



## 🌟 Features

### Employee Management
- ✅ Add new employees with unique employee ID
- ✅ View all employees in a clean, organized table
- ✅ Delete employee records
- ✅ Email and employee ID validation
- ✅ Department-wise organization

### Attendance Management
- ✅ Mark daily attendance (Present/Absent)
- ✅ View attendance records with employee details
- ✅ Filter by employee, date, or date range
- ✅ Automatic date validation (no future dates)
- ✅ Update existing attendance records

### Dashboard
- ✅ Total employees count
- ✅ Total attendance records
- ✅ Today's attendance summary (Present/Absent)
- ✅ Quick navigation cards
- ✅ Real-time statistics

## 🚀 Live Demo

- **Frontend**: https://hrms-lite1.netlify.app/
- **Backend API**: https://human-resource-management-system-backend-snpw.onrender.com
- **API Documentation**: https://human-resource-management-system-backend-snpw.onrender.com/docs

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **Icons**: Lucide React
- **Styling**: Custom CSS with modern design

### Backend
- **Framework**: Django 4.2, Django REST Framework
- **Database**: SQLite (local/dev), PostgreSQL (production)
- **Validation**: Django/DRF serializers
- **Server**: Gunicorn (production), Django dev server (local)
- **CORS**: Enabled for cross-origin requests

## 📋 Prerequisites

- Node.js 16+ and npm
- Python 3.9+
- Git

## 💻 Local Development Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create a `.env` file (see .env.example):
```bash
DATABASE_URL=postgresql://<user>:<password>@<host>:5432/<db_name>
```

5. Run migrations:
```bash
python manage.py migrate
```

6. Run the backend server:
```bash
python manage.py runserver
```

The API will be available at `https://human-resource-management-system-backend-snpw.onrender.com`
- API Documentation: `https://human-resource-management-system-backend-snpw.onrender.com/docs` (Swagger) and `/redoc` (ReDoc)

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
REACT_APP_API_URL=https://human-resource-management-system-backend-snpw.onrender.com
```

4. Start the development server:
```bash
npm start
```

The application will open at `https://hrms-lite1.netlify.app/`

## 📁 Project Structure

```
Human Resource Management System/
├── backend/
│   ├── manage.py            # Django project entrypoint
│   ├── hrms/                # Django project settings
│   ├── api/                 # Django app (models, views, serializers)
│   ├── requirements.txt     # Python dependencies
│   ├── .env.example        # Environment variables example
│   └── .gitignore
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Layout.js           # Main layout with navbar
    │   │   ├── LoadingSpinner.js   # Loading component
    │   │   └── Modal.js            # Reusable modal
    │   ├── pages/
    │   │   ├── Dashboard.js        # Dashboard page
    │   │   ├── Employees.js        # Employee management
    │   │   └── Attendance.js       # Attendance tracking
    │   ├── services/
    │   │   └── api.js              # API service layer
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    ├── package.json
    ├── .env.example
    └── .gitignore
```

## 🔌 API Endpoints

### Employees
- `GET /api/employees/` - Get all employees
- `GET /api/employees/{employee_id}/` - Get employee by ID
- `POST /api/employees/` - Create new employee
- `DELETE /api/employees/{employee_id}/` - Delete employee

### Attendance
- `GET /api/attendance/` - Get all attendance records (with filters)
- `POST /api/attendance/` - Mark attendance
- `GET /api/attendance/employee/{employee_id}/summary/` - Get employee summary

### Dashboard
- `GET /api/dashboard/stats/` - Get dashboard statistics

## 🚢 Deployment

### Backend Deployment (Render)

1. Create a new Web Service
2. Connect your GitHub repository
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `python manage.py migrate && gunicorn hrms.wsgi:application --bind 0.0.0.0:$PORT --workers 2`
5. Add environment variable: `DATABASE_URL` (from your Render PostgreSQL service)
6. Deploy!

### Frontend Deployment (Vercel/Netlify)

1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Add environment variable: `REACT_APP_API_URL=https://human-resource-management-system-backend-snpw.onrender.com`
5. Deploy!

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Loading States**: Smooth loading indicators
- **Empty States**: Helpful empty state messages
- **Error Handling**: User-friendly error messages
- **Toast Notifications**: Real-time feedback for actions
- **Modern Design**: Clean, professional interface
- **Accessibility**: Proper labels and semantic HTML

## ✅ Validation Rules

### Employee
- Employee ID: Required, unique
- Full Name: Required
- Email: Required, valid email format, unique
- Department: Required

### Attendance
- Employee ID: Must exist in database
- Date: Required, cannot be in the future
- Status: Present or Absent
- Unique constraint: One record per employee per day

## 🔒 Security Features

- Input validation on both frontend and backend
- SQL injection prevention (parameterized queries)
- CORS configuration
- Email format validation
- XSS prevention through React

## 📊 Database Schema

### Employees Table
```sql
- employee_id (TEXT, PRIMARY KEY)
- full_name (TEXT, NOT NULL)
- email (TEXT, UNIQUE, NOT NULL)
- department (TEXT, NOT NULL)
- created_at (TEXT, NOT NULL)
```

### Attendance Table
```sql
- id (INTEGER, PRIMARY KEY)
- employee_id (TEXT, FOREIGN KEY)
- date (TEXT, NOT NULL)
- status (TEXT, NOT NULL)
- created_at (TEXT, NOT NULL)
- UNIQUE(employee_id, date)
```

## 🐛 Known Limitations

- Single admin user (no authentication)
- SQLite database (consider PostgreSQL for production)
- No employee editing functionality
- No bulk operations
- Basic filtering only

## 🔄 Future Enhancements

- User authentication and authorization
- Employee profile editing
- Advanced reporting and analytics
- Export data to CSV/Excel
- Email notifications
- Bulk attendance marking
- Leave management
- Role-based access control

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Developed as part of a full-stack development assessment.

## 🙏 Acknowledgments

- Django & Django REST Framework for the robust backend
- React team for the amazing frontend library
- Lucide React for beautiful icons

---

**Note**: This is a lightweight HRMS system designed for demonstration purposes. For production use, consider adding authentication, using PostgreSQL, and implementing additional security measures.
