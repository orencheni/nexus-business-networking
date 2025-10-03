'use client';

import { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Upload, X, File, Image as ImageIcon, AlertCircle, CheckCircle } from 'lucide-react';
import ActionButton from './ActionButton';

interface UploadProgress {
  file: File;
  progress: number;
  status: 'uploading' | 'completed' | 'error';
  error?: string;
}

interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // in bytes
  maxFiles?: number;
  onUpload: (files: File[]) => Promise<void>;
  onProgress?: (progress: UploadProgress[]) => void;
  preview?: boolean;
  dragAndDrop?: boolean;
  autoUpload?: boolean;
  className?: string;
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const getFileTypeIcon = (file: File) => {
  if (file.type.startsWith('image/')) {
    return <ImageIcon className="h-8 w-8 text-blue-500" />;
  }
  return <File className="h-8 w-8 text-gray-500" />;
};

export default function FileUpload({
  accept,
  multiple = false,
  maxSize = 10 * 1024 * 1024, // 10MB default
  maxFiles = 5,
  onUpload,
  onProgress,
  preview = true,
  dragAndDrop = true,
  autoUpload = true,
  className
}: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFilesCallback = useCallback((files: File[]) => {
    const valid: File[] = [];
    const invalid: { file: File; error: string }[] = [];

    files.forEach(file => {
      if (file.size > maxSize) {
        invalid.push({ file, error: `File size exceeds ${formatFileSize(maxSize)}` });
      } else if (accept && !accept.split(',').some(type => {
        const trimmedType = type.trim();
        return trimmedType === file.type ||
               (trimmedType.endsWith('/*') && file.type.startsWith(trimmedType.slice(0, -1)));
      })) {
        invalid.push({ file, error: 'File type not allowed' });
      } else {
        valid.push(file);
      }
    });

    return { valid, invalid };
  }, [maxSize, accept]);

  const uploadFilesCallback = useCallback(async (files: File[]) => {
    setIsUploading(true);

    const progress: UploadProgress[] = files.map(file => ({
      file,
      progress: 0,
      status: 'uploading' as const
    }));

    setUploadProgress(progress);
    onProgress?.(progress);

    try {
      await onUpload(files);

      // Mark all as completed
      const completedProgress = progress.map(p => ({
        ...p,
        progress: 100,
        status: 'completed' as const
      }));

      setUploadProgress(completedProgress);
      onProgress?.(completedProgress);

      // Clear files after successful upload
      setSelectedFiles([]);
    } catch (error) {
      // Mark as error
      const errorProgress = progress.map(p => ({
        ...p,
        status: 'error' as const,
        error: error instanceof Error ? error.message : 'Upload failed'
      }));

      setUploadProgress(errorProgress);
      onProgress?.(errorProgress);
    } finally {
      setIsUploading(false);
    }
  }, [onUpload, onProgress]);

  const handleFiles = useCallback(async (files: File[]) => {
    const { valid, invalid } = validateFilesCallback(files);

    if (invalid.length > 0) {
      // Handle invalid files - could show toast notifications
      console.warn('Invalid files:', invalid);
    }

    if (valid.length === 0) return;

    // Check max files limit
    const totalFiles = selectedFiles.length + valid.length;
    if (totalFiles > maxFiles) {
      console.warn(`Too many files. Maximum ${maxFiles} files allowed.`);
      return;
    }

    const newFiles = [...selectedFiles, ...valid];
    setSelectedFiles(newFiles);

    if (autoUpload) {
      await uploadFilesCallback(newFiles);
    }
  }, [selectedFiles, maxFiles, autoUpload, validateFilesCallback, uploadFilesCallback]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  }, [handleFiles]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    handleFiles(files);
    // Reset input
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(newFiles);
  };

  const clearAll = () => {
    setSelectedFiles([]);
    setUploadProgress([]);
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Upload Area */}
      <div
        className={cn(
          "border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200",
          isDragOver
            ? "border-blue-400 bg-blue-50"
            : "border-gray-300 hover:border-gray-400",
          isUploading && "pointer-events-none opacity-50"
        )}
        onDragOver={dragAndDrop ? handleDragOver : undefined}
        onDragLeave={dragAndDrop ? handleDragLeave : undefined}
        onDrop={dragAndDrop ? handleDrop : undefined}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileInput}
          className="hidden"
        />

        <div className="space-y-4">
          <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
            <Upload className="h-6 w-6 text-gray-600" />
          </div>

          <div>
            <p className="text-lg font-medium text-gray-900">
              {dragAndDrop ? 'Drop files here or click to browse' : 'Click to select files'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {accept && `Accepted formats: ${accept}`}
              {maxSize && ` • Max size: ${formatFileSize(maxSize)}`}
              {maxFiles > 1 && ` • Max files: ${maxFiles}`}
            </p>
          </div>

          <ActionButton
            variant="secondary"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
          >
            Choose Files
          </ActionButton>
        </div>
      </div>

      {/* Selected Files */}
      {selectedFiles.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-900">
              Selected Files ({selectedFiles.length})
            </h4>
            <button
              onClick={clearAll}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Clear all
            </button>
          </div>

          <div className="space-y-2">
            {selectedFiles.map((file, index) => (
              <FilePreview
                key={`${file.name}-${index}`}
                file={file}
                onRemove={() => removeFile(index)}
                progress={uploadProgress.find(p => p.file === file)}
                showPreview={preview}
              />
            ))}
          </div>

          {!autoUpload && selectedFiles.length > 0 && (
            <div className="flex justify-end">
              <ActionButton
                onClick={() => uploadFilesCallback(selectedFiles)}
                loading={isUploading}
              >
                Upload {selectedFiles.length} file{selectedFiles.length > 1 ? 's' : ''}
              </ActionButton>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// File Preview Component
function FilePreview({
  file,
  onRemove,
  progress,
  showPreview
}: {
  file: File;
  onRemove: () => void;
  progress?: UploadProgress;
  showPreview: boolean;
}) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Generate preview for images
  useState(() => {
    if (showPreview && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  });

  return (
    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
      {/* File Icon/Preview */}
      <div className="flex-shrink-0">
        {previewUrl ? (
          <div className="w-10 h-10 rounded overflow-hidden">
            <Image
              src={previewUrl}
              alt={file.name}
              width={40}
              height={40}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          getFileTypeIcon(file)
        )}
      </div>

      {/* File Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">
          {file.name}
        </p>
        <p className="text-xs text-gray-500">
          {formatFileSize(file.size)}
        </p>

        {/* Progress Bar */}
        {progress && (
          <div className="mt-2">
            <div className="flex items-center space-x-2">
              <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                <div
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    progress.status === 'completed' && "bg-green-500",
                    progress.status === 'error' && "bg-red-500",
                    progress.status === 'uploading' && "bg-blue-500"
                  )}
                  style={{ width: `${progress.progress}%` }}
                />
              </div>

              {/* Status Icon */}
              {progress.status === 'completed' && (
                <CheckCircle className="h-4 w-4 text-green-500" />
              )}
              {progress.status === 'error' && (
                <AlertCircle className="h-4 w-4 text-red-500" />
              )}
            </div>

            {progress.error && (
              <p className="text-xs text-red-600 mt-1">{progress.error}</p>
            )}
          </div>
        )}
      </div>

      {/* Remove Button */}
      <button
        onClick={onRemove}
        className="flex-shrink-0 p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200"
        disabled={progress?.status === 'uploading'}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
