import React, { useContext, useEffect, useState } from 'react'
import DashboardLayout from '../layout/DashboardLayout'
import { useAuth } from '@clerk/clerk-react'
import { UserCreditsContext } from '../context/UserCreditsContext'
import apiEndpoints from '../util/apiEndpoints'
import axios from 'axios'
import toast from 'react-hot-toast'
import UploadBox from '../components/UploadBox'
import { Globe, Loader2, Lock } from 'lucide-react'

function Dashboard() {
  const [files, setFiles] = useState([])
  const [uploadFiles, setUploadFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [isPublic, setIsPublic] = useState(false)
  const [messageType, setMessageType] = useState('')
  const [remainingUploads, setRemainingUploads] = useState(5)

  const { fetchUserCredits } = useContext(UserCreditsContext)
  const {credits, setCredits}=useContext(UserCreditsContext);
  const { getToken } = useAuth()

  const MAX_FILES = 5

  useEffect(() => {
    const fetchRecentFiles = async () => {
      setLoading(true)
      try {
        const token = await getToken()
        const res = await axios.get(apiEndpoints.FETCH_FILES, {
          headers: { Authorization: `Bearer ${token}` }
        })

        const sorted = res.data
          .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt))
          .slice(0, 5)

        setFiles(sorted)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchRecentFiles()
  }, [getToken])

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files)

    if (uploadFiles.length + selected.length > MAX_FILES) {
      setMessage(`You can only upload a maximum of ${MAX_FILES} files at once.`)
      setMessageType('error')
      return
    }

    setUploadFiles(prev => [...prev, ...selected])
    setMessage('')
    setMessageType('')
  }

  const handleRemoveFile = (index) => {
    setUploadFiles(prev => prev.filter((_, i) => i !== index))
  }

  useEffect(() => {
    setRemainingUploads(MAX_FILES - uploadFiles.length)
  }, [uploadFiles])


  const handleUpload = async () => {
    if (uploadFiles.length === 0) {
      setMessage('Please select at least one file to upload.')
      setMessageType('error')
      return
    }

    setUploading(true)
    setMessage('Uploading files...')
    setMessageType('info')

    const formData = new FormData()
    uploadFiles.forEach(file => formData.append('files', file))

    try {
      const token = await getToken()

      await axios.post(apiEndpoints.UPLOAD_FILE, formData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      setMessage('Files uploaded successfully!')
      setMessageType('success')
      setUploadFiles([])

      const res = await axios.get(apiEndpoints.FETCH_FILES, {
        headers: { Authorization: `Bearer ${token}` }
      })

      const sorted = res.data
        .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt))
        .slice(0, 5)

      setFiles(sorted)
      await fetchUserCredits()

    } catch (err) {
      toast.error('Upload failed')
      setMessage(err.response?.data?.message || 'Upload failed')
      setMessageType('error')
    } finally {
      setUploading(false)
    }
  }
    const formatFileSize=(bytes)=>{
        if(bytes<1024) return bytes + ' B';
        else if(bytes<1048576) return (bytes/1024).toFixed(1)+' KB';
        else return (bytes/1048576).toFixed(1)+' MB';
    }

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="p-8 min-h-screen">
        <h1 className="text-2xl font-semibold">My Drive</h1>
        <p className="text-gray-500 mb-8">
          Upload, manage, and share your files securely
        </p>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              messageType === 'error'
                ? 'bg-red-50 text-red-700'
                : messageType === 'success'
                ? 'bg-green-50 text-green-700'
                : 'bg-purple-50 text-purple-700'
            }`}
          >
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Upload */}
          <div className="lg:col-span-2">
            <UploadBox
              files={uploadFiles}
              onFileChange={handleFileChange}
              onRemoveFile={handleRemoveFile}
              onUpload={handleUpload}
              uploading={uploading}
              remainingCredits={credits}
            />
          </div>

          {/* Recent Files */}
          <div className="lg:col-span-3 bg-white rounded-xl border shadow-sm">
            <div className="p-5 border-b">
              <h2 className="font-semibold text-gray-800">
                Recent Files ({files.length})
              </h2>
            </div>

            {loading ? (
              <div className="h-48 flex items-center justify-center">
                <Loader2 className="animate-spin text-purple-600" />
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead className="text-gray-500 border-b">
                  <tr>
                    <th className="px-5 py-3 text-left">NAME</th>
                    <th className="px-5 py-3 text-left">SIZE</th>
                    <th className="px-5 py-3 text-left">UPLOADED BY</th>
                    <th className="px-5 py-3 text-left">MODIFIED</th>
                    <th className="px-5 py-3 text-left">SHARING</th>
                  </tr>
                </thead>
                <tbody>
                  {files.map((file, i) => (
                    <tr key={i} className="border-b last:border-none">
                      <td className="px-5 py-4 text-purple-600 font-medium">
                        {file.name}
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        {formatFileSize(file.size)}
                      </td>
                      <td className="px-5 py-4 text-gray-600">You</td>
                      <td className="px-5 py-4 text-gray-600">
                        {new Date(file.uploadedAt).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-4 flex items-center gap-1 text-gray-600">
                        {file.isPublic?(
                            <>
                            <Globe size={16} className="text-green-500"/>
                            <span className="group-hover:underline">
                              Public
                            </span>
                            </>
                          ):(
                            <>
                              <Lock size={16} className='text-gray-500'/>
                              <span className="group-hover:underline">
                                Private
                              </span>
                            </>
                          )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Dashboard
