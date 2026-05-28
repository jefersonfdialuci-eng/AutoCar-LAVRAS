import React, { useState, useRef } from 'react';
import { Upload } from 'lucide-react';

interface DeviceImageUploaderProps {
  id: string;
  onUploadSuccess: (base64: string) => void;
  onUploadMultiple?: (base64List: string[]) => void;
  multiple?: boolean;
  label?: string;
  helperText?: string;
}

export function DeviceImageUploader({ 
  id, 
  onUploadSuccess, 
  onUploadMultiple,
  multiple = false,
  label = 'Selecionar arquivo', 
  helperText = 'Suporta PNG, JPG ou WEBP (Max 5MB)' 
}: DeviceImageUploaderProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFiles = (files: FileList) => {
    if (!files || files.length === 0) return;

    const filesArray = Array.from(files);
    
    // Filter out non-images
    const validImages = filesArray.filter(f => f.type.startsWith('image/'));
    if (validImages.length === 0) {
      setErrorMsg('Por favor, selecione apenas arquivos de imagem.');
      return;
    }

    // Filter by size (5MB limit)
    const withinSize = validImages.filter(f => f.size <= 5 * 1024 * 1024);
    if (withinSize.length < validImages.length) {
      setErrorMsg('Algumas imagens eram muito grandes (> 5MB) e foram ignoradas.');
    } else {
      setErrorMsg(null);
    }

    if (withinSize.length === 0) return;

    const results: string[] = [];
    let loadedCount = 0;

    withinSize.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target && typeof e.target.result === 'string') {
          results.push(e.target.result);
        }
        loadedCount++;
        if (loadedCount === withinSize.length) {
          if (multiple && onUploadMultiple) {
            onUploadMultiple(results);
          } else if (results.length > 0) {
            onUploadSuccess(results[0]);
          }
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files) {
      processFiles(e.target.files);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full flex flex-col gap-1" id={`${id}-container`}>
      <input
        ref={fileInputRef}
        type="file"
        id={id}
        accept="image/*"
        multiple={multiple}
        onChange={handleChange}
        className="hidden"
      />
      
      <div
        id={`${id}-dropzone`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick}
        className={`border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer transition-all ${
          isDragActive 
            ? 'border-primary bg-primary/10' 
            : 'border-[#2d2d30] bg-[#111113] hover:border-primary/40 hover:bg-[#151518]'
        }`}
      >
        <Upload 
          id={`${id}-upload-icon`}
          className={`h-5 w-5 mb-2 transition-colors ${isDragActive ? 'text-primary' : 'text-on-surface-variant'}`} 
        />
        <p id={`${id}-label-text`} className="text-xs font-semibold text-center text-on-surface select-none">
          {label}
        </p>
        <span id={`${id}-helper-text`} className="text-[9px] text-on-surface-variant mt-1 text-center select-none block">
          {helperText}
        </span>
      </div>

      {errorMsg && (
        <span id={`${id}-error-text`} className="text-[10px] text-red-500 font-semibold mt-1">
          ⚠️ {errorMsg}
        </span>
      )}
    </div>
  );
}
