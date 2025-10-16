# BuddyScore Next.js - Football Predictions App

A modern football predictions application built with Next.js 15, TypeScript, and Tailwind CSS. Compete with friends by predicting match outcomes and track your score on the leaderboard.

## 🚀 Features

- **Match Predictions**: Predict scores for upcoming football matches
- **Live Tracking**: Real-time match status and score updates
- **Leaderboard**: Compete with friends and track rankings
- **Tournament Progress**: Follow tournament progression and results
- **User Profiles**: Detailed user statistics and prediction history
- **Wager System**: Place friendly wagers on match outcomes
- **Responsive Design**: Optimized for desktop and mobile devices

## 🛠️ Tech Stack

- **Framework**: [Next.js 15.5.5](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + SCSS
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **State Management**: [TanStack Query](https://tanstack.com/query)
- **Testing**: [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📦 Installation

1. **Clone or navigate to the project**:
   ```bash
   cd /home/kevin/workspace/buddyscore/buddyscore_nextjs
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   ```
   http://localhost:3000
   ```

## 🏃‍♂️ Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm test             # Run tests
npm test -- --watch  # Run tests in watch mode
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

## 🗂️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page (redirects to /tournaments)
│   ├── providers.tsx      # Client-side providers
│   ├── globals.scss       # Global styles
│   ├── login/             # Login page
│   ├── tournaments/       # Tournaments listing
│   ├── tournament/[id]/   # Tournament details (dynamic)
│   ├── dashboard/         # Main dashboard
│   ├── user/[id]/         # User profile (dynamic)
│   ├── match/[id]/        # Match details (dynamic)
│   └── ...               # Other routes
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── MatchCard.tsx     # Match display component
│   ├── Leaderboard.tsx   # Leaderboard component
│   └── ...              # Other components
├── data/                 # Mock data and utilities
├── types/                # TypeScript type definitions  
├── hooks/                # Custom React hooks
└── styles/               # SCSS modules and variables
```

## 🎮 Usage

### Making Predictions
1. Navigate to **Tournaments** or **Dashboard**
2. Click on an upcoming match
3. Set your predicted score
4. Submit before the 1-hour cutoff

### Viewing Results  
- Check the **Leaderboard** to see rankings
- Visit **Previous Results** for match outcomes
- View **User Profiles** for detailed statistics

### Scoring System
- **Exact Score + Winner**: 3 points
- **Correct Winner Only**: 1 point  
- **Incorrect Prediction**: 0 points

## 🧪 Testing

The project includes comprehensive tests:

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage  

# Run specific test file
npm test MatchCard.test.tsx
```

**Current Test Coverage**:
- ✅ 87 tests passing
- ✅ Data layer fully tested
- ✅ Component interactions tested
- ✅ Navigation and routing tested

## 🎨 Styling

### Design System
- **Colors**: Football-themed color palette
- **Typography**: Modern, accessible font hierarchy  
- **Components**: Consistent shadcn/ui component library
- **Responsive**: Mobile-first responsive design

### Customization
- Global styles: `src/app/globals.scss`
- SCSS variables: `src/styles/_variables.scss`
- Component styles: Individual component files

## 🔧 Configuration

### Environment Variables
Create `.env.local` for environment-specific settings:
```bash
# Add your environment variables here
NEXT_PUBLIC_API_URL=your_api_url
```

### Next.js Configuration
Key configurations in `next.config.ts`:
- SCSS support enabled
- Package optimizations for faster builds
- TypeScript strict mode

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full feature set with optimal layout
- **Tablet**: Adapted interface for medium screens  
- **Mobile**: Touch-friendly interface with condensed layout

## 🚦 Performance

- **Server-side rendering** for faster initial loads
- **Code splitting** for optimized bundle sizes
- **Image optimization** ready for implementation
- **Automatic prefetching** of route segments

## 🔐 Authentication

The app includes a basic authentication system:
- Login page with form validation
- Protected routes (requires login)
- User session management via localStorage

*Note: This is a demo implementation. For production, implement proper authentication.*

## 📈 Future Enhancements

### Planned Features
- [ ] Real-time match updates via WebSocket
- [ ] Push notifications for match results
- [ ] Social features (comments, reactions)
- [ ] Advanced statistics and analytics
- [ ] Mobile app (React Native)

### Technical Improvements
- [ ] Server Components for better performance
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] API routes for backend functionality
- [ ] Advanced caching strategies
- [ ] Internationalization (i18n)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and add tests
4. Ensure all tests pass: `npm test`
5. Commit your changes: `git commit -am 'Add feature'`
6. Push to the branch: `git push origin feature-name`
7. Submit a pull request

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 📞 Support

For questions or issues:
- Create an issue in the repository
- Check the [Migration Summary](MIGRATION_SUMMARY.md) for technical details
- Review the [Next.js documentation](https://nextjs.org/docs)

---

**Built with ❤️ using Next.js and modern web technologies**
