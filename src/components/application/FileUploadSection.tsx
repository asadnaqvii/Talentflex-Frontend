"use client";

import { useRef, useState } from "react";
import type { ApplicationFile, FileType } from "@/types";

interface FileUploadSectionProps {
  title: string;
  description: string;
  fileType: FileType;
  accept: string;
  files: ApplicationFile[];
  onUpload: (file: ApplicationFile) => void;
  onRemove: (fileId: string) => void;
}

export default function FileUploadSection({
  title,
  description,
  fileType,
  accept,
  files,
  onUpload,
  onRemove,
}: FileUploadSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // TODO: Replace with actual upload logic
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      clearInterval(progressInterval);
      setUploadProgress(100);

      // Create mock ApplicationFile
      const mockFile: ApplicationFile = {
        id: Math.random().toString(36).substr(2, 9),
        applicationId: "temp",
        fileType,
        fileUrl: URL.createObjectURL(selectedFile),
        originalFilename: selectedFile.name,
        mimeType: selectedFile.type,
        sizeBytes: selectedFile.size,
        uploadedAt: new Date().toISOString(),
      };

      onUpload(mockFile);
    } catch (error) {
      console.error("Error uploading file:", error);
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div className="mb-8">
      <h2 className="text-lg font-bold text-[#1A1A1A] mb-2">{title}</h2>
      <p className="text-sm text-[#676767] mb-4">{description}</p>

      {files.length === 0 ? (
        <div className="border-2 border-dashed border-[#EDEDED] rounded-xl p-8 text-center">
          <div className="w-16 h-16 bg-[#F6F6F6] rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-[#3D80F8]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
          </div>

          {isUploading ? (
            <div className="space-y-3">
              <p className="text-sm text-[#676767]">Uploading...</p>
              <div className="max-w-xs mx-auto">
                <div className="w-full bg-[#F6F6F6] rounded-full h-2">
                  <div
                    className="bg-[#3D80F8] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-xs text-[#676767] mt-2">
                  {uploadProgress}%
                </p>
              </div>
            </div>
          ) : (
            <>
              <p className="text-sm text-[#676767] mb-4">
                Drag and drop your file here, or click to browse
              </p>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-6 py-3 bg-[#3D80F8] text-white text-sm font-semibold rounded-lg hover:bg-blue-600 transition-colors"
              >
                Choose File
              </button>
            </>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      ) : (
        <div className="space-y-3">
          {files.map((file) => (
            <div
              key={file.id}
              className="flex items-center gap-4 p-4 bg-[#F6F6F6] rounded-xl"
            >
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-6 h-6 text-[#3D80F8]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#1A1A1A] truncate">
                  {file.originalFilename}
                </p>
                <p className="text-xs text-[#676767]">
                  {formatFileSize(file.sizeBytes)}
                </p>
              </div>
              <button
                onClick={() => onRemove(file.id)}
                className="p-2 text-[#676767] hover:text-red-500 hover:bg-white rounded-lg transition-colors"
                aria-label="Remove file"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          ))}

          {/* Upload Another Button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="w-full py-3 border-2 border-[#EDEDED] text-[#3D80F8] text-sm font-semibold rounded-lg hover:bg-[#F6F6F6] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Replace File
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
}
