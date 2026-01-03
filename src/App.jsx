import { useState } from 'react';
import { Layout } from './Layout';
import { FileUpload } from './components/FileUpload';
import { AnalysisResult } from './components/AnalysisResult';
import { parseResume } from './utils/parser';
import { analyzeResume } from './utils/analyzer';

function App() {
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleUpload = async (uploadedFile) => {
    setFile(uploadedFile);
    setIsAnalyzing(true);
    setError(null);

    try {
      // 1. Parse the file
      const text = await parseResume(uploadedFile);

      if (!text || text.length < 50) {
        throw new Error("Could not extract enough text from the resume. Is it an image-based PDF?");
      }

      console.log("Extracted text length:", text.length);

      // 2. Analyze the text
      const analysisResults = analyzeResume(text);

      // Simulate a small delay for better UX
      setTimeout(() => {
        setResults(analysisResults);
        setIsAnalyzing(false);
      }, 1500);

    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to analyze resume.");
      setIsAnalyzing(false);
    }
  };

  return (
    <Layout>
      {!results ? (
        <>
          <FileUpload onUpload={handleUpload} isAnalyzing={isAnalyzing} />
          {error && (
            <div className="mt-4 max-w-2xl mx-auto p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 text-center">
              {error}
            </div>
          )}
        </>
      ) : (
        <div className="container-custom">
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={() => { setResults(null); setFile(null); }}
              className="text-gray-500 hover:text-gray-900 font-medium transition-colors"
            >
              &larr; Upload another resume
            </button>
          </div>
          <AnalysisResult results={results} onDownload={() => alert("This checks your resume against ATS rules. To fix it, edit your original file based on these suggestions!")} />
        </div>
      )}
    </Layout>
  );
}

export default App;
