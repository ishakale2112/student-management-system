# 🎓 Student Management System

A modern, bold, and responsive Educational Student Management System frontend built with React. This project features a professional academic-tech design with dark/light mode support, smooth animations, and a component-based architecture.

## ✨ Features

- **🎨 Modern UI Design**: Bold, clean interface with glassmorphism effects and gradient backgrounds
- **🌙 Dark/Light Mode**: Toggle between dark and light themes with smooth transitions
- **📱 Fully Responsive**: Mobile-first design that works on all devices
- **🎭 Smooth Animations**: Powered by Framer Motion for delightful user experience
- **🔍 Search Functionality**: Real-time search across student records
- **📊 Dashboard**: Visual statistics and chart placeholders
- **📝 Form Validation**: Client-side validation with error handling
- **🔔 Toast Notifications**: Non-intrusive feedback system
- **🧭 Navigation**: React Router with active link highlighting

## 📄 Pages

1. **Home**: Hero section with feature highlights and CTAs
2. **Students**: Table/card view with search, edit, and delete functionality
3. **Add Student**: Form with validation for adding new students
4. **Dashboard**: Statistics cards and chart placeholders
5. **About**: Information about the system and its purpose
6. **Contact**: Contact form and social links

## 🛠️ Tech Stack

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **React Router DOM**: Client-side routing
- **TailwindCSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Lucide React**: Beautiful icon set

## 📦 Installation

1. Navigate to the project directory:
```bash
cd student-management-system
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📁 Project Structure

```
student-management-system/
├── src/
│   ├── components/      # Reusable components (Navbar, Footer)
│   ├── pages/          # Page components (Home, Students, etc.)
│   ├── context/        # React Context providers (Theme, Toast)
│   ├── data/           # Dummy data for demonstration
│   ├── utils/          # Utility functions
│   ├── App.jsx         # Main app component with routing
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles with Tailwind
├── public/             # Static assets
├── index.html          # HTML template
├── package.json        # Dependencies
├── tailwind.config.js  # Tailwind configuration
├── vite.config.js      # Vite configuration
└── README.md           # This file
```

## 🎨 Design Features

- **Glassmorphism**: Frosted glass effect on cards and navigation
- **Gradient Backgrounds**: Beautiful gradient overlays
- **Card-based Layout**: Modern card design with hover effects
- **Typography**: Clean, bold typography with proper spacing
- **Accent Colors**: Blue, purple, and teal accent colors
- **Smooth Transitions**: All interactions have smooth animations

## 🔧 Customization

### Theme Colors
Edit `tailwind.config.js` to customize the color palette:

```javascript
theme: {
  extend: {
    colors: {
      primary: { /* your colors */ },
      accent: { /* your colors */ },
    },
  },
}
```

### Dummy Data
Edit `src/data/students.js` to modify the sample student data.

## 📝 Notes

- This is a frontend-only demonstration
- No backend logic is implemented
- All data is stored in-memory (resets on refresh)
- Chart placeholders are ready for integration with charting libraries
- Form submissions simulate API calls with timeouts

## 🤝 Contributing

This is a demonstration project for educational purposes. Feel free to fork and modify it for your needs.

## 📄 License

This project is open source and available for educational use.

## 🎯 Future Enhancements

- Backend API integration
- Real database connectivity
- Authentication system
- Advanced charting with Recharts or Chart.js
- File upload functionality
- Export to PDF/Excel
- Advanced filtering and sorting
- Multi-language support

---

Built with ❤️ using React and modern web technologies.
