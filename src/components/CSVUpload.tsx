import React, { useState } from 'react';
import { Upload, Download, AlertCircle, CheckCircle } from 'lucide-react';
import { parseCSV, generateSampleCSV } from '../utils/csvParser';
import { Product } from '../types/Product';

interface CSVUploadProps {
  onImport: (products: Product[]) => Promise<number>;
}

export default function CSVUpload({ onImport }: CSVUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (file: File) => {
    if (!file.name.toLowerCase().endsWith('.csv')) {
      setMessage({ type: 'error', text: 'Please upload a CSV file.' });
      return;
    }

    setUploading(true);
    setMessage(null);

    try {
      const text = await file.text();
      const products = parseCSV(text);
      
      if (products.length === 0) {
        setMessage({ type: 'error', text: 'No valid products found in the CSV file.' });
        return;
      }

      const importedCount = await onImport(products);
      setMessage({ 
        type: 'success', 
        text: `Successfully imported ${importedCount} new products from ${products.length} total records.` 
      });
    } catch (error) {
      setMessage({ type: 'error', text: 'Error parsing CSV file. Please check the format.' });
    } finally {
      setUploading(false);
    }
  };

  const downloadSample = () => {
    const csv = generateSampleCSV();
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample-products.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Import Products from CSV</h3>
        <p className="text-sm text-gray-600">
          Upload a CSV file to import multiple products at once. 
          <button 
            onClick={downloadSample}
            className="text-blue-600 hover:text-blue-700 ml-1 underline"
          >
            Download sample CSV
          </button>
        </p>
      </div>

      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-lg font-medium text-gray-900 mb-2">
          Drop your CSV file here, or click to browse
        </p>
        <p className="text-sm text-gray-500 mb-4">
          Supports CSV files up to 10MB
        </p>
        
        <input
          type="file"
          accept=".csv"
          onChange={handleFileInput}
          className="hidden"
          id="csv-upload"
          disabled={uploading}
        />
        
        <label
          htmlFor="csv-upload"
          className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 cursor-pointer transition-colors ${
            uploading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {uploading ? 'Processing...' : 'Choose File'}
        </label>
      </div>

      {message && (
        <div className={`mt-4 p-4 rounded-lg flex items-start space-x-3 ${
          message.type === 'success' 
            ? 'bg-green-50 text-green-800' 
            : 'bg-red-50 text-red-800'
        }`}>
          {message.type === 'success' ? (
            <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
          )}
          <p className="text-sm">{message.text}</p>
        </div>
      )}

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-2">CSV Format Requirements:</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• First row should contain column headers</li>
          <li>• Required columns: TYPE, BRAND, ID, SKU, TITLE, CATEGORY</li>
          <li>• Price format: € 505.00 or 505.00</li>
          <li>• Dimensions should include units (e.g., 100mm)</li>
          <li>• Use commas to separate columns, quotes for text with commas</li>
        </ul>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={downloadSample}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
        >
          <Download className="h-4 w-4 mr-2" />
          Download Sample CSV
        </button>
      </div>
    </div>
  );
}