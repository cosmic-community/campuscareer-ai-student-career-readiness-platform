# CampusCareer AI - Student Career Readiness Platform

![App Preview](https://imgix.cosmicjs.com/e2eec970-a9da-11f0-936e-dbe343b25d95-photo-1494790108377-be9c29b29330-1760541789731.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A comprehensive career readiness platform for college students featuring AI-powered resume creation, mock interviews, gamification, and performance analytics. Built with Next.js 15, TypeScript, and Cosmic headless CMS.

## ✨ Features

- **Student Dashboard** - Personalized overview showing readiness score, badges earned, resume status, and career progress
- **AI Resume Creator** - Generate professional resumes with AI suggestions and completeness tracking
- **Mock Interview Practice** - Behavioral and technical interview simulations with AI-generated feedback
- **Gamification System** - Earn badges and points for completing career preparation milestones
- **Career Tips Library** - Curated professional development content organized by category
- **Performance Analytics** - Career readiness scoring based on resume completion and interview performance
- **Responsive Design** - Mobile-friendly interface that works on all devices
- **Real-time Progress Tracking** - Visual indicators for student achievement and improvement areas

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68efbb745826bf8f4eb73e0a&clone_repository=68efbe093412178f1afa3e81)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Sure! Here's your *MVP project description converted into a clear prompt* suitable for guiding development, design, or AI assistance:
> 
> ---
> 
> *Prompt:*
> 
> "Build an MVP web/app platform called *CampusCareer AI* for college students preparing for internships, placements, and skill development. The MVP should include the following core features:
> 
> 1. *AI Resume Creator*
> 
>    * Students input their education, skills, projects, and internships.
>    * Platform generates a professional resume automatically in PDF format.
> 
> 2. *Mock Interview Module*
> 
>    * AI-driven mock interviews for common behavioral and technical questions.
>    * Provides simple text-based feedback and scoring.
> 
> 3. *Student Dashboard*
> 
>    * Displays resume status, mock interview progress, and badges earned.
>    * Shows personalized suggestions for next steps.
> 
> 4. *Gamification (Basic)*
> 
>    * Award badges for completing modules like resume creation and mock interviews.
> 
> 5. *Performance Predictor*
> 
>    * AI model predicts student readiness based on resume completeness and mock interview scores.
>    * Displays a 'Readiness Score' (0–100) with improvement suggestions.
> 
> *Optional / Future Features:*
> 
> * AI Assistant for personalized guidance.
> * Language learning and practice with pronunciation feedback.
> * College-specific internship/job board.
> * Faculty collaboration for career guidance content.
> 
> *Tech Stack for MVP:*
> 
> * Frontend: React / Next.js
> * Backend: Node.js / Django
> * Database: MongoDB / PostgreSQL
> * AI: OpenAI GPT API for resume generation and interview feedback
> * Hosting: AWS / Firebase
> 
> *User Flow:*
> 
> 1. Student signs up → lands on dashboard.
> 2. Inputs details → generates AI resume.
> 3. Takes mock interview → receives feedback.
> 4. Dashboard shows progress, badges, and performance prediction.
> 
> Focus on developing *AI resume creator, mock interview module, dashboard, and performance predictor* for the MVP. Gamification, AI assistant, language learning, and job board can be added in later iterations."
> 
> ---
> 
> I can also make a *shorter, punchy version of this prompt* optimized for submitting to AI tools like ChatGPT or MidJourney for rapid prototyping. Do you want me to do that?"

### Code Generation Prompt

> Based on the content model I created for "Sure! Here's your *MVP project description converted into a clear prompt* suitable for guiding development, design, or AI assistance:
> 
> ---
> 
> *Prompt:*
> 
> "Build an MVP web/app platform called *CampusCareer AI* for college students preparing for internships, placements, and skill development. The MVP should include the following core features:
> 
> 1. *AI Resume Creator*
> 
>    * Students input their education, skills, projects, and internships.
>    * Platform generates a professional resume automatically in PDF format.
> 
> 2. *Mock Interview Module*
> 
>    * AI-driven mock interviews for common behavioral and technical questions.
>    * Provides simple text-based feedback and scoring.
> 
> 3. *Student Dashboard*
> 
>    * Displays resume status, mock interview progress, and badges earned.
>    * Shows personalized suggestions for next steps.
> 
> 4. *Gamification (Basic)*
> 
>    * Award badges for completing modules like resume creation and mock interviews.
> 
> 5. *Performance Predictor*
> 
>    * AI model predicts student readiness based on resume completeness and mock interview scores.
>    * Displays a 'Readiness Score' (0–100) with improvement suggestions.
> 
> *Optional / Future Features:*
> 
> * AI Assistant for personalized guidance.
> * Language learning and practice with pronunciation feedback.
> * College-specific internship/job board.
> * Faculty collaboration for career guidance content.
> 
> *Tech Stack for MVP:*
> 
> * Frontend: React / Next.js
> * Backend: Node.js / Django
> * Database: MongoDB / PostgreSQL
> * AI: OpenAI GPT API for resume generation and interview feedback
> * Hosting: AWS / Firebase
> 
> *User Flow:*
> 
> 1. Student signs up → lands on dashboard.
> 2. Inputs details → generates AI resume.
> 3. Takes mock interview → receives feedback.
> 4. Dashboard shows progress, badges, and performance prediction.
> 
> Focus on developing *AI resume creator, mock interview module, dashboard, and performance predictor* for the MVP. Gamification, AI assistant, language learning, and job board can be added in later iterations."
> 
> ---
> 
> I can also make a *shorter, punchy version of this prompt* optimized for submitting to AI tools like ChatGPT or MidJourney for rapid prototyping. Do you want me to do that?", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Next.js 15** - React framework with App Router architecture
- **TypeScript** - Type-safe development with strict mode
- **Tailwind CSS** - Utility-first CSS framework for modern styling
- **Cosmic** - Headless CMS for content management
- **Lucide React** - Modern icon library
- **Bun** - Fast JavaScript runtime and package manager

## 📋 Prerequisites

- Bun installed on your system
- A Cosmic account with a bucket containing the career readiness content model
- Environment variables configured (see below)

## 🚀 Installation

1. Install dependencies:
```bash
bun install
```

2. Create a `.env.local` file in the root directory:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
```

3. Run the development server:
```bash
bun run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📚 Cosmic SDK Examples

### Fetching Students with Related Data

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch students with all related object data
const response = await cosmic.objects
  .find({ type: 'students' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const students = response.objects
```

### Fetching Student Badges with Relationships

```typescript
// Fetch student badges with connected student and badge data
const response = await cosmic.objects
  .find({ type: 'student-badges' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Access nested data directly
response.objects.forEach(studentBadge => {
  const student = studentBadge.metadata.student
  const badge = studentBadge.metadata.badge
  console.log(`${student.title} earned ${badge.title}`)
})
```

### Fetching Mock Interviews by Student

```typescript
// Fetch interviews for a specific student
const response = await cosmic.objects
  .find({ 
    type: 'mock-interviews',
    'metadata.student': studentId
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const interviews = response.objects
```

### Fetching Career Tips by Category

```typescript
// Fetch tips filtered by category
const response = await cosmic.objects
  .find({ 
    type: 'career-tips',
    'metadata.category.key': 'resume'
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(0)

const resumeTips = response.objects
```

## 🌐 Cosmic CMS Integration

This application uses Cosmic as a headless CMS with the following content structure:

### Content Types

1. **Students** - Student profiles with education, skills, projects, and readiness scores
2. **Resumes** - Resume records with completion status and AI suggestions
3. **Mock Interviews** - Interview sessions with questions, responses, and feedback
4. **Badges** - Achievement definitions with criteria and point values
5. **Student Badges** - Junction table connecting students to earned badges
6. **Career Tips** - Professional development content organized by category

### Key Features

- **Object Relationships** - Connected objects using object metafields with depth parameter
- **Select Dropdown Values** - Proper handling of dropdown metadata (status, category, interview type)
- **JSON Metafields** - Structured data for projects, work experience, and interview Q&A
- **Image Optimization** - Imgix integration for responsive, optimized images
- **Proper Type Safety** - Complete TypeScript interfaces matching Cosmic object structure

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
4. Deploy!

### Environment Variables

Required environment variables:

- `COSMIC_BUCKET_SLUG` - Your Cosmic bucket slug
- `COSMIC_READ_KEY` - Your Cosmic read key

## 📖 Project Structure

```
campuscareer-ai/
├── app/
│   ├── page.tsx                 # Homepage with feature overview
│   ├── students/
│   │   └── [slug]/
│   │       └── page.tsx         # Student detail pages
│   ├── tips/
│   │   ├── page.tsx             # Career tips listing
│   │   └── [slug]/
│   │       └── page.tsx         # Individual tip pages
│   ├── layout.tsx               # Root layout with navigation
│   └── globals.css              # Global styles
├── components/
│   ├── StudentCard.tsx          # Student profile card
│   ├── BadgeDisplay.tsx         # Badge showcase component
│   ├── InterviewCard.tsx        # Interview session card
│   ├── TipCard.tsx              # Career tip card
│   ├── ReadinessScore.tsx       # Readiness score gauge
│   └── CosmicBadge.tsx          # "Built with Cosmic" badge
├── lib/
│   ├── cosmic.ts                # Cosmic SDK client
│   └── utils.ts                 # Utility functions
├── types.ts                     # TypeScript type definitions
└── public/
    └── dashboard-console-capture.js  # Console logging script
```

## 🎯 Key Features Explained

### Student Dashboard

Each student has a personalized dashboard showing:
- Career readiness score (0-100)
- Total points earned through gamification
- Resume status (Not Started, In Progress, Completed)
- Earned badges with visual display
- Recent mock interview performance
- Profile information and academic details

### AI Resume Creator

The resume system includes:
- Resume completeness scoring (0-100%)
- Status tracking (Draft, Final)
- AI-generated improvement suggestions
- Connection to student profile data
- Visual status indicators

### Mock Interview Module

Interview features include:
- Behavioral and technical interview types
- Question and response tracking
- AI-generated feedback in HTML format
- Performance scoring (0-100)
- Duration tracking
- Connection to student profiles

### Gamification System

Achievement tracking with:
- Badge definitions with criteria
- Point values for each badge
- Visual badge icons with custom colors
- Student-specific badge awards
- Date earned tracking
- Total points leaderboard potential

### Career Tips Library

Professional development content featuring:
- Category filtering (Resume, Interview, Networking, Skills)
- Priority level indicators (High, Medium, Low)
- Target audience specifications
- Rich HTML content with formatting
- Featured images for visual appeal
- Responsive card layout

## 📝 License

This project is open source and available under the MIT License.

<!-- README_END -->