# BNI Israel Directory - Next.js App

A modern, responsive business network directory for BNI Israel built with Next.js 15, TypeScript, and internationalization support.

## 🚀 Features

### ✅ **Core Functionality**
- **Member Directory**: Browse 1,704+ members across 55 chapters
- **Advanced Search**: Real-time search with fuzzy matching using Fuse.js
- **Smart Filtering**: Filter by profession, chapter, contact availability
- **Chapter Management**: View chapters with meeting times and locations
- **Contact Integration**: Direct phone calls and BNI messaging system

### 🌍 **Internationalization**
- **Hebrew (Primary)**: Full RTL support with Hebrew interface
- **English**: Complete English translation
- **Language Toggle**: Easy switching between languages
- **RTL/LTR Support**: Proper text direction handling

### 📱 **Modern UI/UX**
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Beautiful Cards**: Member cards with company logos and contact buttons
- **Intuitive Navigation**: Clean, accessible navigation
- **Fast Performance**: Static generation with client-side search

### 🔍 **Search & Discovery**
- **Multi-field Search**: Name, company, profession, business description
- **Search Suggestions**: Real-time suggestions as you type
- **Advanced Filters**: Profession, chapter, contact availability
- **Smart Sorting**: Multiple sorting options with Hebrew support

## 🏗️ **Technical Architecture**

### **Data Management**
- **JSON-based**: No database complexity - uses JSON files
- **Static Generation**: Pre-rendered pages for optimal performance
- **Client-side Search**: Instant search without server requests
- **Type Safety**: Full TypeScript support

### **Performance Optimizations**
- **Static Generation**: Pre-built pages for fast loading
- **Code Splitting**: Optimized bundle sizes
- **Image Optimization**: Next.js automatic image optimization
- **Caching**: Built-in Next.js caching strategies

## 📊 **Data Insights**

Based on the analysis of 1,704 members across 55 chapters:

- **71.5%** have phone numbers
- **70.5%** have company names
- **68.1%** have professions (220 unique types!)
- **38.4%** have business descriptions
- **30%** have company logos
- **68%** have BNI messaging IDs

## 🛠️ **Tech Stack**

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Internationalization**: next-intl
- **Search**: Fuse.js for fuzzy search
- **Icons**: Lucide React
- **Data**: JSON files (no database needed)

## 🚀 **Getting Started**

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd bni-directory

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📁 **Project Structure**

```
src/
├── app/                    # Next.js App Router
│   ├── [locale]/          # Internationalized routes
│   │   ├── page.tsx       # Home page
│   │   ├── members/       # Members directory
│   │   └── chapters/      # Chapters directory
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── MemberCard.tsx     # Member display card
│   ├── SearchBar.tsx      # Search interface
│   ├── FilterPanel.tsx    # Advanced filtering
│   └── Navigation.tsx     # Main navigation
├── lib/                   # Utilities and data
│   ├── data.ts           # Data loading functions
│   ├── search.ts         # Search and filtering logic
│   └── types.ts          # TypeScript definitions
├── i18n/                  # Internationalization
│   ├── routing.ts         # Locale routing config
│   └── request.ts         # Request configuration
└── data/                  # JSON data files
    ├── chapter_01_TLV.json
    ├── chapter_02_אביבים.json
    └── ... (55 chapter files)
```

## 🌐 **Internationalization**

### Supported Locales
- **Hebrew (he)**: Primary language with RTL support
- **English (en)**: Full translation

### Adding New Languages
1. Add locale to `src/i18n/routing.ts`
2. Create translation file in `messages/[locale].json`
3. Update middleware configuration

## 🔍 **Search Features**

### Search Capabilities
- **Fuzzy Matching**: Find members even with typos
- **Multi-field**: Search across name, company, profession, description
- **Real-time**: Instant results as you type
- **Suggestions**: Auto-complete suggestions

### Filtering Options
- **Profession**: Filter by 220+ unique professions
- **Chapter**: Filter by specific chapters
- **Contact**: Members with phone numbers
- **Description**: Members with business descriptions

## 📱 **Responsive Design**

### Breakpoints
- **Mobile**: < 768px - Single column layout
- **Tablet**: 768px - 1024px - Two column layout  
- **Desktop**: > 1024px - Three column layout

### RTL Support
- **Hebrew**: Right-to-left text direction
- **English**: Left-to-right text direction
- **Automatic**: Language-specific layouts

## 🚀 **Performance**

### Build Metrics
- **Static Pages**: 5 pre-rendered pages
- **Bundle Size**: ~172kB for members page
- **First Load**: ~134kB shared JS
- **Middleware**: 49.9kB

### Optimization Features
- **Static Generation**: Pre-built pages
- **Code Splitting**: Automatic route-based splitting
- **Image Optimization**: Next.js automatic optimization
- **Tree Shaking**: Unused code elimination

## 🔧 **Development**

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Environment Variables
No environment variables required - uses JSON data files.

## 📈 **Analytics & Insights**

### Member Statistics
- **Total Members**: 1,704
- **Total Chapters**: 55
- **Average Chapter Size**: 31 members
- **Largest Chapter**: 56 members
- **Smallest Chapter**: 1 member

### Professional Distribution
- **Legal Services**: 42 real estate lawyers, 39 family lawyers
- **Real Estate**: 41 mortgage consultants, 27 residential brokers
- **Accounting**: 29 accountants
- **Design**: 26 interior designers, 20 photographers

## 🎯 **Future Enhancements**

### Planned Features
- **Analytics Dashboard**: Member engagement metrics
- **Advanced Filtering**: Geographic, industry-based filters
- **Export Functionality**: CSV/Excel export
- **Mobile App**: React Native version
- **API Integration**: Real-time data updates

### Technical Improvements
- **PWA Support**: Offline capability
- **Advanced Caching**: Redis integration
- **Search Analytics**: Query tracking
- **Performance Monitoring**: Real-time metrics

## 🤝 **Contributing**

### Development Setup
1. Clone the repository
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Open http://localhost:3000

### Code Standards
- **TypeScript**: Strict type checking enabled
- **ESLint**: Configured for Next.js best practices
- **Prettier**: Code formatting
- **RTL Support**: Proper Hebrew text handling

## 📄 **License**

This project is proprietary software for BNI Israel.

## 🆘 **Support**

For technical support or questions:
- **Documentation**: Check this README
- **Issues**: Create GitHub issues for bugs
- **Features**: Submit feature requests

---

**Built with ❤️ for BNI Israel using Next.js 15, TypeScript, and modern web technologies.**