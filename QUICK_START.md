# Agent Origami - Quick Start Guide

Get up and running with Agent Origami in **3 simple steps**.

---

## Prerequisites Checklist

Before you begin, ensure you have:

- [ ] **Node.js 22+** installed (`node --version`)
- [ ] **npm 10+** installed (`npm --version`)
- [ ] **Git** installed
- [ ] **PostgreSQL database** (or Neon account) - [Get Neon Free](https://neon.tech)
- [ ] **Docker** (optional, for containerized development)

---

## Step 1: Installation (2 minutes)

```bash
# 1. Clone the repository
git clone https://github.com/your-org/agent-origami.git
cd agent-origami

# 2. Install dependencies
npm install

# Expected output: "added 1109 packages in ~36s"
```

**Verification:**

```bash
npm list --depth=0  # Should show all 86 dependencies
```

---

## Step 2: Configuration (1 minute)

```bash
# 1. Create environment file
cp .env.example .env

# 2. Edit .env with your settings
nano .env  # or use your preferred editor
```

**Required Environment Variables:**

```bash
# Database (REQUIRED)
DATABASE_URL=postgresql://user:password@host:5432/database

# Server (optional, defaults shown)
PORT=5000
NODE_ENV=development

# Session (required for production)
SESSION_SECRET=your-random-secret-here
```

**Generate SESSION_SECRET:**

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Example DATABASE_URL (Neon):**

```
postgresql://username:password@ep-cool-cloud-123456.us-east-2.aws.neon.tech/agentorigami
```

---

## Step 3: Database Setup & Start (1 minute)

```bash
# 1. Push database schema
npm run db:push

# Expected output: "Pushing schema to database..."

# 2. Start development server
npm run dev

# Expected output:
# 12:30:45 PM [express] serving on port 5000
```

**Open your browser:**

```
http://localhost:5000
```

You should see the Agent Origami homepage with 9 component cards! 🎉

---

## Verification Checklist

- [ ] Server starts without errors
- [ ] Homepage loads with 9 AI component cards
- [ ] Clicking a component shows detail page with YouTube tutorial
- [ ] Dark mode toggle works (top right corner)
- [ ] No console errors in browser DevTools (F12)
- [ ] Interactive demo works (scroll down on homepage)

---

## Common Commands

### Development

```bash
npm run dev              # Start dev server (hot reload)
npm run build            # Build for production
npm start                # Start production server

npm run lint             # Check code style
npm run lint:fix         # Auto-fix linting issues

npm test                 # Run tests
npm run test:watch       # Run tests in watch mode
npm run test:coverage    # Run tests with coverage report
```

### Database

```bash
npm run db:push          # Push schema changes to database
npm run db:studio        # Open Drizzle Studio (database GUI)
```

### Production Build

```bash
npm run build            # Build client + server
npm start                # Run production server
```

---

## Exploring the Application

### 1. Component Selection (Homepage)

Browse all 9 AI agent components:

1. **Prompt Engineering** (Ninja Star) - 10 min, Intermediate
2. **LLM Core** (Paper Crane) - 15 min, Intermediate
3. **Planning** (Koi Fish) - 8 min, Beginner
4. **Reasoning** (Turtle) - 15 min, Beginner
5. **Memory System** (Storage Box) - 10 min, Beginner
6. **Tool Use** (Butterfly) - 11 min, Intermediate
7. **Guardrails & Safety** (Dog) - 8 min, Beginner
8. **System Orchestration** (Rocket) - 12 min, Intermediate
9. **Evaluation & Testing** (Jumping Frog) - 8 min, Beginner

### 2. Component Detail Pages

Click any component to see:

- **Embedded YouTube tutorial** (origami folding instructions)
- **What It Does** (educational explanation)
- **Why It Matters** (real-world relevance)
- **Key Concepts** (5+ technical concepts)
- **Technical Details** (implementation info)
- **Presentation Tips** (5+ tips for teaching)

### 3. Interactive Demo

Scroll down on the homepage to try the **step-by-step AI agent workflow demo**:

- Click through 9 steps showing how components work together
- Jump to specific components using the component buttons
- See real-world examples for each step

---

## Troubleshooting

### Issue: "Cannot connect to database"

**Solutions:**

1. **Verify DATABASE_URL:**

   ```bash
   echo $DATABASE_URL  # Should show your database URL
   ```

2. **Test connection:**

   ```bash
   psql $DATABASE_URL -c "SELECT 1"
   ```

3. **Check Neon dashboard** (if using Neon):
   - Visit https://console.neon.tech
   - Verify database is active
   - Check connection string

4. **Firewall/Network:**
   - Ensure your IP is allowed
   - Check VPN settings

---

### Issue: "Port 5000 already in use"

**Solution 1:** Change port in `.env`:

```bash
PORT=3000
```

**Solution 2:** Kill process on port 5000:

```bash
# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

---

### Issue: "Module not found" errors

**Solution:**

```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install

# Verify all dependencies installed
npm list --depth=0
```

---

### Issue: "npm run build fails"

**Solution:**

```bash
# Clear build cache
rm -rf dist/

# Rebuild
npm run build

# Check for specific errors in output
```

---

### Issue: "Vite HMR not working"

**Solution:**

1. **Check Vite dev server:**

   ```bash
   # Should see Vite output in terminal
   # VITE v5.4.20  ready in XXX ms
   ```

2. **Clear browser cache:**
   - Press `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R`

3. **Restart dev server:**
   ```bash
   # Stop server (Ctrl+C)
   npm run dev
   ```

---

## Development Tips

### 1. Hot Reload

Changes to files automatically reload:

- **Client files** (React components): Instant hot reload
- **Server files**: Auto-restart required (use `nodemon` if preferred)

### 2. TypeScript-Style Development

Even though this is JavaScript, you get IntelliSense from `jsconfig.json`:

```javascript
// Autocomplete works for imports
import { Button } from '@components/ui/button'; // ✅ Auto-completes

// Path aliases configured
import { storage } from '@shared/schema'; // ✅ Works
```

### 3. Linting Before Commit

Git hooks automatically run:

- **Pre-commit:** Linting + security scanning
- **Pre-push:** Tests + build verification

**Bypass hooks (not recommended):**

```bash
git commit --no-verify
```

### 4. Database GUI

View and edit data visually:

```bash
npm run db:studio
```

Opens Drizzle Studio at `https://local.drizzle.studio`

---

## Next Steps

### For Developers

1. **Explore the Code:**
   - `client/src/` - React components
   - `server/` - Express backend
   - `shared/schema.js` - Database schema

2. **Read Documentation:**
   - `ARCHITECTURE.md` - System design
   - `IMPLEMENTATION_PLAN.md` - Integration plan
   - `JAVASCRIPT_CONVERSION_SUMMARY.md` - Tech stack details

3. **Add Features:**
   - Create new components in `client/src/components/`
   - Add API routes in `server/routes.js`
   - Extend database schema in `shared/schema.js`

### For Deployment

1. **Set up CI/CD:**
   - Jenkins pipeline already configured
   - Push to `master` triggers automatic build

2. **Deploy to OpenShift:**
   - See `DEPLOYMENT_GUIDE.md` for instructions
   - Docker multi-stage build ready

3. **Monitor Application:**
   - Health check: `http://localhost:5000/health`
   - Logs: Check server console output

---

## Getting Help

### Resources

- **Documentation:** See `/docs` folder
- **Issues:** Open GitHub issue with error details
- **Logs:** Check terminal output for errors
- **Database:** Use `npm run db:studio` to inspect data

### Debug Checklist

When encountering issues:

1. ✅ Check `.env` file exists and has DATABASE_URL
2. ✅ Verify Node.js version: `node --version` (should be 22+)
3. ✅ Check dependencies: `npm list --depth=0`
4. ✅ Review server logs in terminal
5. ✅ Check browser console (F12) for client errors
6. ✅ Verify database is accessible
7. ✅ Try clean install: `rm -rf node_modules && npm install`

---

## Feature Overview

### 🎨 Frontend Features

- ✅ 9 interactive AI component modules
- ✅ 60+ UI components (shadcn/ui)
- ✅ Dark mode support
- ✅ Responsive design (mobile-first)
- ✅ Smooth animations (Framer Motion)
- ✅ YouTube tutorial integration
- ✅ Interactive workflow demo

### 🔧 Backend Features

- ✅ RESTful API with Express
- ✅ PostgreSQL database
- ✅ User authentication ready (Passport.js)
- ✅ Session management
- ✅ Health check endpoint
- ✅ Request logging

### 🏗️ Developer Experience

- ✅ Hot module replacement (HMR)
- ✅ Path aliases for clean imports
- ✅ ESLint + Prettier
- ✅ Git hooks for code quality
- ✅ Comprehensive tests
- ✅ Database GUI (Drizzle Studio)

---

## Success! 🎉

You should now have:

- ✅ Development server running on http://localhost:5000
- ✅ Database connected and schema created
- ✅ 9 AI component modules accessible
- ✅ All features working

**Enjoy building with Agent Origami!**

---

**Need more help?** Check out:

- `ARCHITECTURE.md` - Technical architecture
- `README.md` - Project overview
- `DEPLOYMENT_GUIDE.md` - Production deployment

**Happy coding!** 🚀
