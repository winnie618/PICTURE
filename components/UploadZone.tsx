
import React, { useRef } from 'react';

interface Props {
  onUpload: (base64: string) => void;
  currentImage: string | null;
}

const UploadZone: React.FC<Props> = ({ onUpload, currentImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpload(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => fileInputRef.current?.click();

  return (
    <div className="relative group">
      {!currentImage ? (
        <button
          onClick={triggerUpload}
          className="w-full h-80 border-2 border-dashed border-slate-700 rounded-3xl flex flex-col items-center justify-center transition-all hover:border-indigo-500 hover:bg-indigo-500/5 group"
        >
          <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
            <svg className="w-8 h-8 text-slate-400 group-hover:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <span className="text-slate-300 font-medium">Click to upload photo</span>
          <span className="text-slate-500 text-sm mt-1">JPEG, PNG up to 10MB</span>
        </button>
      ) : (
        <div className="relative h-80 rounded-3xl overflow-hidden bg-slate-800 border border-slate-700 shadow-inner">
          <img 
            src={currentImage} 
            className="w-full h-full object-contain" 
            alt="Upload Preview" 
          />
          <div className="absolute inset-0 bg-slate-900/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
            <button
              onClick={triggerUpload}
              className="px-6 py-2 bg-white text-slate-900 rounded-full font-semibold text-sm shadow-xl"
            >
              Replace Photo
            </button>
          </div>
        </div>
      )}
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default UploadZone;
