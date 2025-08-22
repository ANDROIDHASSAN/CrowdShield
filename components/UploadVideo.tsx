
import React, { useState, useCallback } from 'react';
import { UploadCloudIcon } from './icons/Icons';

interface UploadVideoProps {
  onFileUpload: (file: File) => void;
}

const UploadVideo: React.FC<UploadVideoProps> = ({ onFileUpload }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileUpload(e.target.files[0]);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileUpload(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  }, [onFileUpload]);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  return (
    <div className="bg-brand-secondary p-8 rounded-xl shadow-2xl border border-brand-accent/50 max-w-3xl mx-auto text-center flex flex-col items-center">
      <h2 className="text-3xl font-bold text-white mb-2">Upload Video for Analysis</h2>
      <p className="text-brand-light mb-8">Drag & drop your MP4 or AVI files here, or click to select a file.</p>
      
      <div 
        className={`w-full p-10 border-2 border-dashed rounded-lg transition-colors duration-300 ${isDragging ? 'border-brand-cyan bg-brand-accent/50' : 'border-brand-accent hover:border-brand-cyan'}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept="video/mp4,video/x-msvideo,video/avi"
          onChange={handleFileChange}
        />
        <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
          <UploadCloudIcon className={`h-16 w-16 mb-4 transition-colors duration-300 ${isDragging ? 'text-white' : 'text-brand-light'}`} />
          <span className="font-semibold text-white">
            {isDragging ? 'Drop file here' : 'Click to upload or drag and drop'}
          </span>
          <p className="text-sm text-brand-light mt-1">Maximum file size: 500MB</p>
        </label>
      </div>
    </div>
  );
};

export default UploadVideo;
