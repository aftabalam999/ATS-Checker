# ATS Resume Checker 📄✨

A free, fast, and intelligent resume analyzer that helps you optimize your resume for Applicant Tracking Systems (ATS) and get more interview callbacks.

![React](https://img.shields.io/badge/React-19.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.18-38B2AC)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Features

- **16 Crucial Resume Checks** - Comprehensive analysis covering all important aspects
- **Fast & Free** - Instant analysis with no cost or signup required
- **Drag & Drop Interface** - Simple and intuitive file upload
- **Multiple Format Support** - Works with PDF and DOCX files
- **Smart Analysis** - Checks for:
  - ✅ Content & Section completeness
  - ✅ ATS parseability
  - ✅ Quantified impact & metrics
  - ✅ Word repetition
  - ✅ Spelling & grammar
- **Visual Score Dashboard** - Easy-to-understand results with actionable feedback
- **Animated UI** - Smooth, modern interface with Framer Motion
- **Responsive Design** - Works seamlessly on desktop and mobile devices

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/ats-checker.git
cd ats-checker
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

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.4
- **Styling**: TailwindCSS 4.1.18
- **Animations**: Framer Motion 12.23.26
- **File Parsing**:
  - PDF.js for PDF files
  - Mammoth for DOCX files
- **File Upload**: React Dropzone
- **Icons**: Lucide React

## 📁 Project Structure

```
ats-checker/
├── src/
│   ├── components/
│   │   ├── AnalysisResult.jsx    # Displays analysis results
│   │   ├── FileUpload.jsx         # Drag & drop file upload
│   │   ├── FixMistakesModal.jsx   # Modal for issue details
│   │   ├── Footer.jsx             # Footer component
│   │   ├── Header.jsx             # Header component
│   │   ├── IssueAccordion.jsx     # Accordion for issues
│   │   ├── ProgressBar.jsx        # Progress indicator
│   │   └── ScoreCard.jsx          # Score display card
│   ├── utils/
│   │   ├── analyzer.js            # Resume analysis logic
│   │   ├── parser.js              # File parsing utilities
│   │   └── cn.js                  # Utility for className merging
│   ├── App.jsx                    # Main application component
│   ├── Layout.jsx                 # Layout wrapper
│   └── main.jsx                   # Application entry point
├── public/                        # Static assets
├── package.json                   # Project dependencies
└── vite.config.js                 # Vite configuration
```

## 🎨 How It Works

1. **Upload**: Drag and drop or click to upload your resume (PDF or DOCX)
2. **Parse**: The app extracts text from your resume using PDF.js or Mammoth
3. **Analyze**: Smart algorithms check your resume against 16 key criteria:
   - Required sections (Experience, Education, Skills, Summary, Projects)
   - ATS compatibility
   - Quantified achievements with numbers/percentages
   - Word repetition and variety
   - Common spelling errors
4. **Review**: Get a comprehensive score with detailed feedback
5. **Improve**: Use actionable suggestions to enhance your resume

## 📊 Scoring System

The overall score is calculated using weighted components:

- **Content & Sections** (30%)
- **Quantifying Impact** (25%)
- **Spelling & Grammar** (20%)
- **Repetition** (15%)
- **ATS Parse Rate** (10%)

## 🎨 Customization

### Tailwind Configuration

The project uses Tailwind CSS v4. Customize colors and styles in [tailwind.config.js](tailwind.config.js).

### Analysis Rules

Modify the analysis logic in [src/utils/analyzer.js](src/utils/analyzer.js) to add or adjust checks.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🐛 Known Issues

- Image-based PDFs may not be parsed correctly (OCR not implemented)
- Spelling check is basic and covers only common errors

## 🔮 Future Enhancements

- [ ] Advanced spell checking with comprehensive dictionary
- [ ] Industry-specific resume templates
- [ ] PDF export with suggested improvements
- [ ] More detailed grammar analysis
- [ ] Keyword optimization for specific job descriptions
- [ ] Resume comparison feature

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Aftab Alam**

## 🙏 Acknowledgments

- PDF.js for PDF parsing
- Mammoth.js for DOCX parsing
- The React and Vite communities
- All contributors and users

---

Made with ❤️ to help job seekers land their dream jobs
