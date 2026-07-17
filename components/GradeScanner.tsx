
import React, { useState, useRef } from 'react';
import { analyzeTranscript } from '../services/geminiService';
import { SubjectGrade } from '../types';

interface GradeScannerProps {
  onScanComplete: (grades: SubjectGrade[]) => void;
}

const GradeScanner: React.FC<GradeScannerProps> = ({ onScanComplete }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    setError(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64Data = e.target?.result?.toString().split(',')[1];
      if (base64Data) {
        try {
          const grades = await analyzeTranscript(base64Data);
          if (grades.length > 0) {
            onScanComplete(grades);
          } else {
            setError("Could not extract any grades. Please try a clearer photo.");
          }
        } catch (err) {
          setError("Scanning failed. Please check your connection.");
          console.error(err);
        } finally {
          setIsScanning(false);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center text-center">
      <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-[#1A365D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      
      <h2 className="text-2xl font-bold text-[#1A365D] mb-2 font-heading">UniAid Scan</h2>
      <p className="text-gray-500 mb-8 max-w-sm">
        Upload your official result slip. Our AI will automatically extract your subjects and grades.
      </p>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-6 w-full text-sm">
          {error}
        </div>
      )}

      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={isScanning}
        className={`w-full max-w-xs py-4 rounded-2xl font-bold transition-all flex items-center justify-center space-x-2 ${
          isScanning ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-[#1A365D] text-white hover:bg-[#2A4A7F]'
        }`}
      >
        {isScanning ? (
          <>
            <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Analyzing Transcript...</span>
          </>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            <span>Upload Result Slip</span>
          </>
        )}
      </button>
      
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        className="hidden"
        accept="image/*,.pdf"
      />
      
      <p className="mt-4 text-xs text-gray-400">Supported formats: PNG, JPG, PDF (Max 5MB)</p>
    </div>
  );
};

export default GradeScanner;
