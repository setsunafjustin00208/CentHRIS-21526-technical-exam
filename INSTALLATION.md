# 🚀 CentHRIS - Installation & Running Guide

## Prerequisites

- **Node.js**: 18.x or higher
- **npm**: 9.x or higher (comes with Node.js)
- **Terminal**: Command line access

## 📦 Installation Steps

### 1. Navigate to Project Directory

```bash
cd /mnt/d/files/Documents/coding_exam/centhris
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- Nuxt 3
- Vue 3
- Pinia (state management)
- TypeScript
- Bulma CSS (via CDN in nuxt.config.ts)
- Font Awesome (via CDN in nuxt.config.ts)

**Note**: Bulma and Font Awesome are loaded via CDN, so no additional installation needed.

### 3. Start Development Server

```bash
npm run dev
```

The application will start at: **http://localhost:3000**

## 🌐 Available Routes

Once the server is running, visit these URLs:

- **http://localhost:3000/employees** - Employee management page
- **http://localhost:3000/work-schedules** - Work schedules list
- **http://localhost:3000/work-schedules/assign** - Assign schedules
- **http://localhost:3000/attendance** - Attendance logs (virtual scrolling demo)

## 📊 Sample Data

The application includes mock API endpoints with sample data:

### Employees API
- **Endpoint**: `GET /api/employees?search={query}&page={page}&per_page=10`
- **Sample Data**: 15 employees across IT, HR, Sales, Marketing, Finance departments
- **Features**: Search by name, email, or department; pagination

### Permissions API
- **Endpoint**: `GET /api/permissions`
- **Sample Data**: 8 permissions (employee.*, schedule.*)

### Work Schedules API
- **Endpoint**: `GET /api/work-schedules`
- **Sample Data**: 3 schedules (Morning, Night, Weekend shifts)

### Schedule Assignment API
- **Endpoint**: `POST /api/work-schedules/assign`
- **Accepts**: employee_ids, schedule_id, start_date, end_date

## 🧪 Testing the Features

### Test Employee Search & Pagination
1. Go to http://localhost:3000/employees
2. Type "john" in search box (400ms debounce)
3. Click pagination buttons to navigate pages

### Test Permission System
1. Open browser console
2. Navigate to any page
3. Check that permissions are loaded once and cached

### Test Work Schedule Assignment
1. Go to http://localhost:3000/work-schedules/assign
2. Select employees (multi-select)
3. Choose a schedule
4. Set date range
5. Click "Assign Schedule"

### Test Virtual Scrolling Performance
1. Go to http://localhost:3000/attendance
2. Scroll through 5,000 records
3. Notice smooth 60fps scrolling

## 🛠️ Build for Production

```bash
# Build the application
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
centhris/
├── app.vue                    # Root component
├── nuxt.config.ts             # Nuxt configuration
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
│
├── components/                # Vue components
│   ├── EmployeeTable.vue
│   ├── BuggySearch.vue
│   ├── FixedSearch.vue
│   └── work-schedules/
│
├── composables/               # Reusable logic
│   └── usePermission.ts
│
├── pages/                     # Route pages
│   ├── employees/
│   ├── work-schedules/
│   └── attendance/
│
├── server/                    # API endpoints
│   └── api/
│       ├── employees.get.ts
│       ├── permissions.get.ts
│       ├── work-schedules.get.ts
│       └── work-schedules/
│           └── assign.post.ts
│
├── stores/                    # Pinia stores
│   ├── employee.ts
│   ├── workSchedule.ts
│   └── filter.ts
│
└── types/                     # TypeScript types
    ├── employee.ts
    ├── permission.ts
    └── workSchedule.ts
```

## 🐛 Troubleshooting

### Issue: Port 3000 already in use
```bash
# Use a different port
PORT=3001 npm run dev
```

### Issue: Module not found errors
```bash
# Clear cache and reinstall
rm -rf node_modules .nuxt
npm install
```

### Issue: TypeScript errors
```bash
# Generate Nuxt types
npx nuxi prepare
```

### Issue: Bulma/Font Awesome not loading
The CSS is loaded via CDN in `nuxt.config.ts`. If you prefer local installation:

```bash
npm install bulma @fortawesome/fontawesome-free
```

Then update `nuxt.config.ts`:
```typescript
css: [
  'bulma/css/bulma.css',
  '@fortawesome/fontawesome-free/css/all.css',
]
```

## 📝 Quick Commands Reference

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Generate static site
npm run generate
```

## ✅ Verification Checklist

After installation, verify:

- [ ] Server starts without errors
- [ ] Can access http://localhost:3000
- [ ] Employee page loads with sample data
- [ ] Search functionality works (400ms debounce)
- [ ] Pagination works
- [ ] Work schedules page loads
- [ ] Permission system works (check console)
- [ ] Virtual scrolling is smooth on attendance page

## 🎯 Next Steps

1. **Customize Sample Data**: Edit files in `server/api/` to add more data
2. **Connect Real API**: Replace mock endpoints with real backend
3. **Add Tests**: Install Vitest for unit testing
4. **Deploy**: Use Vercel, Netlify, or your preferred hosting

## 📞 Need Help?

Check the documentation files:
- `README.md` - Comprehensive feature documentation
- `DEVELOPMENT_SUMMARY.md` - Implementation details
- `QUICK_START.md` - Developer guide
- `PROJECT_COMPLETION_REPORT.md` - Project overview

## 🎉 You're Ready!

Your CentHRIS application is now running locally with sample data. Start exploring the features!

**Default URL**: http://localhost:3000
