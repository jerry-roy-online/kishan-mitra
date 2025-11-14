'use client';

import { useState, useRef, DragEvent, ChangeEvent } from 'react';
import { Upload, X, Camera, FileText, Image as ImageIcon } from 'lucide-react';
import { Button } from './button';
import { Label } from './label';

interface FileUploadProps {
  id?: string;
  value?: string;
  onChange: (value: string) => void;
  accept?: string;
  maxSize?: number;
  label?: string;
  allowCamera?: boolean;
  type: 'image' | 'document' | 'video';
  required?: boolean;
}

export function FileUpload({ id, value, onChange, accept = '*', maxSize = 10 * 1024 * 1024, label = 'File Upload', allowCamera = false, type, required = false }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelection(files[0]);
    }
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelection(files[0]);
    }
  };

  const handleCameraInput = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelection(files[0]);
    }
  };

  const handleFileSelection = (file: File) => {
    if (file.size > maxSize) {
      alert(`File size must be less than ${maxSize / (1024 * 1024)}MB`);
      return;
    }

    setSelectedFile(file);

    // Create preview for images and convert to base64
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        setPreview(base64);
        onChange(base64);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
      // For non-image files, we still need to convert to base64 or handle appropriately
      const reader = new FileReader();
      reader.onload = (e) => {
        onChange(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPreview(null);
    onChange('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const openCamera = () => {
    cameraInputRef.current?.click();
  };

  const getAcceptString = () => {
    if (accept !== '*') return accept;
    
    switch (type) {
      case 'image':
        return 'image/*';
      case 'document':
        return '.pdf,.doc,.docx,.txt,.jpg,.jpeg,.png';
      case 'video':
        return 'video/*';
      default:
        return '*/*';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'image':
        return <ImageIcon className="w-8 h-8 text-gray-400" />;
      case 'document':
        return <FileText className="w-8 h-8 text-gray-400" />;
      case 'video':
        return <Upload className="w-8 h-8 text-gray-400" />;
      default:
        return <Upload className="w-8 h-8 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}{required && <span className="text-red-500 ml-1">*</span>}</Label>
      
      {selectedFile ? (
        <div className="relative border-2 border-gray-200 rounded-lg p-4">
          {preview ? (
            <img src={preview} alt="Preview" className="w-full h-32 object-cover rounded" />
          ) : (
            <div className="flex items-center space-x-3">
              {getIcon()}
              <div>
                <p className="font-medium text-sm">{selectedFile.name}</p>
                <p className="text-xs text-gray-500">{(selectedFile.size / 1024).toFixed(2)} KB</p>
              </div>
            </div>
          )}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2"
            onClick={removeFile}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      ) : (
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
            isDragging ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={openFilePicker}
        >
          {getIcon()}
          <p className="mt-2 text-sm text-gray-600">
            Drag & drop or click to select file
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {type === 'image' && 'Supports all image formats'}
            {type === 'document' && 'Supports PDF, DOC, DOCX, TXT, images'}
            {type === 'video' && 'Supports all video formats'}
          </p>
          
          {allowCamera && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={(e) => {
                e.stopPropagation();
                openCamera();
              }}
            >
              <Camera className="w-4 h-4 mr-2" />
              Take Photo
            </Button>
          )}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept={getAcceptString()}
        onChange={handleFileInput}
        className="hidden"
      />
      
      {allowCamera && (
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleCameraInput}
          className="hidden"
        />
      )}
    </div>
  );
}