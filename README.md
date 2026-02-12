# LOT Platform - Frontend

React-based frontend for the Learning Online Together platform with professional UI/UX.

## Features

- ✅ Responsive design (Mobile, Tablet, Desktop)
- ✅ User authentication (Login/Signup)
- ✅ Course exploration with filtering
- ✅ Event management and calendar
- ✅ User dashboard with 6 tabs
- ✅ Payment integration (RuPay/Razorpay)
- ✅ WhatsApp notifications
- ✅ Real-time notifications with Toast
- ✅ State management with Zustand
- ✅ Tailwind CSS for styling

## Project Structure

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   └── Footer.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Courses.js
│   │   ├── Login.js
│   │   ├── Signup.js
│   │   ├── Events.js
│   │   └── Dashboard.js
│   ├── services/
│   │   └── api.js
│   ├── store/
│   │   └── index.js
│   ├── utils/
│   │   └── helpers.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── .env.example
```

## Prerequisites

- Node.js (v14+)
- npm or yarn

## Installation

1. **Clone and navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your API endpoint:
   ```
   REACT_APP_API_URL=http://localhost:8000/api
   REACT_APP_STRIPE_PUBLIC_KEY=your_key_here
   ```

4. **Start development server**
   ```bash
   npm start
   ```

   The app will run on `http://localhost:3000`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Key Components

### Header
- Fixed navigation with logo
- Search functionality
- User authentication links
- Mobile-responsive hamburger menu

### Home Page
- Hero slider with promos
- Statistics section
- Featured courses carousel
- Upcoming events
- Testimonials
- CTA banner

### Courses Page
- Grid layout (3 columns on desktop)
- Sidebar filters:
  - Search
  - Category
  - Level (Beginner, Intermediate, Advanced)
  - Price range
  - Duration
- Course cards with ratings and pricing

### Dashboard
- **Overview Tab**: Stats, badges, quick actions
- **My Courses Tab**: Enrolled courses with progress
- **Schedule Tab**: Calendar and event management
- **Progress Tab**: Detailed course progress
- **Certificates Tab**: Earned certificates
- **Settings Tab**: Account settings and profile

### Authentication
- JWT token-based auth
- Local storage for tokens
- Protected routes
- Auto-redirect on auth failure

### API Integration
- Axios instance with interceptors
- Automatic token injection
- Error handling
- Loading states

## Styling

- **Tailwind CSS**: Utility-first CSS framework
- **Custom colors**: Primary (#FF8C42), Secondary (#2D3436), Accent (#00B894)
- **Responsive**: Mobile-first approach
- **Icons**: React Icons (FiIcon)

## State Management

Zustand stores for:
- Authentication (user, token)
- Courses (list, filters)
- Events (calendar, registrations)
- Dashboard (tabs, data)
- Payments (status, method)

## API Endpoints Used

```
POST   /auth/signup
POST   /auth/login
POST   /auth/logout
GET    /auth/profile
PUT    /auth/profile

GET    /courses
GET    /courses/{id}
POST   /courses/{id}/enroll
GET    /courses/{id}/progress

GET    /events
GET    /events/{id}
POST   /events/{id}/rsvp
GET    /events/my-schedule

POST   /payments/create
POST   /payments/verify
GET    /payments/transactions

GET    /dashboard/overview
GET    /dashboard/my-courses
GET    /dashboard/progress
GET    /dashboard/certificates
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization

- Code splitting with React Router
- Image optimization
- Lazy loading
- CSS minification (production)
- Gzip compression

## Common Tasks

### Add a new page
1. Create component in `src/pages/`
2. Add route in `App.js`
3. Create API calls in `services/api.js` if needed
4. Update navigation in Header

### Add new API endpoint
1. Add function in `services/api.js`
2. Create Zustand store if needed
3. Use in component with loading/error states

### Style changes
- Update Tailwind config: `tailwind.config.js`
- Add custom CSS in `index.css`
- Use Tailwind classes in components

## Troubleshooting

### API connection fails
- Check `REACT_APP_API_URL` in `.env`
- Ensure backend is running
- Check CORS settings

### Token issues
- Clear localStorage
- Logout and login again
- Check token format and validity

### Styling issues
- Run `npm install` to ensure Tailwind is installed
- Clear cache: `npm cache clean --force`
- Rebuild: `npm start`

## Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload `build` folder to Netlify
```

### Docker
```bash
docker build -t lot-frontend .
docker run -p 3000:3000 lot-frontend
```

## License

MIT License - See LICENSE file for details

## Support

For issues or questions, contact: support@lotplatform.com
