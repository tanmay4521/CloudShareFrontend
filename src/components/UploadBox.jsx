import React, { useRef, useState } from "react";
import { Upload, X, FileText } from "lucide-react";

function UploadBox({
  files = [],
  onFileChange,
  onRemoveFile,
  onUpload,
  uploading = false,
  remainingCredits = 0,
  isUploadDisabled,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      onFileChange({ target: { files: e.dataTransfer.files } });
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-gray-800 font-medium">
          <Upload size={18} />
          Upload Files
        </div>
        <p className="text-sm text-gray-500">
          {remainingCredits} credits remaining
        </p>
      </div>

      {/* Upload Box */}
      <div
        onClick={() => inputRef.current.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl cursor-pointer transition
          ${
            isDragging
              ? "border-purple-500 bg-purple-50"
              : "border-purple-300 bg-white"
          }
        `}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          hidden
          onChange={onFileChange}
          disabled={uploading}
        />

        <div className="flex flex-col items-center justify-center py-14 text-center">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-100 mb-4">
            <Upload className="text-purple-600" />
          </div>

          <p className="text-sm font-medium text-gray-700">
            Drag and drop files here
          </p>
          <p className="text-sm text-gray-500 mt-1">
            or click to browse ({remainingCredits} credits remaining)
          </p>
        </div>
      </div>

      {/* Selected Files */}
      {files.length > 0 && (
        <div className="mt-6">
          <p className="text-sm font-medium text-gray-700 mb-2">
            Selected Files ({files.length})
          </p>

          <div className="border rounded-lg divide-y">
            {files.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between px-4 py-3"
              >
                <div className="flex items-center gap-3 truncate">
                  <FileText className="text-purple-500" size={18} />
                  <div className="truncate">
                    <p className="text-sm font-medium truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                {!uploading && (
                  <button
                    onClick={() => onRemoveFile(index)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Button */}
      <button
        onClick={onUpload}
        disabled={isUploadDisabled}
        className={`mt-6 w-full py-3 rounded-lg text-white font-medium transition
          ${
            isUploadDisabled
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-700"
          }
        `}
      >
        {uploading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
}

export default UploadBox;
