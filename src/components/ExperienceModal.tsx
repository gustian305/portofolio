import { useEffect, useState } from 'react'
import Modal from './ui/Modal'
import type { Experience } from '../types'
import { uploadService } from '../lib/supabase'

interface Props {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  initialData?: Experience | null
}

const ExperienceModal = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: Props) => {
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')

  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [isCurrent, setIsCurrent] = useState(false)

  const [logoUrl, setLogoUrl] = useState('')
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    if (initialData) {
      setCompany(initialData.company_name || '')
      setRole(initialData.role || '')
      setLocation(initialData.location || '')
      setDescription(initialData.description || '')

      setStartDate(initialData.start_date || '')
      setEndDate(initialData.end_date || '')
      setIsCurrent(initialData.is_current || false)

      setLogoUrl(initialData.company_logo_url || '')
    } else {
      setCompany('')
      setRole('')
      setLocation('')
      setDescription('')
      setStartDate('')
      setEndDate('')
      setIsCurrent(false)
      setLogoUrl('')
    }
  }, [initialData])

  const handleUpload = async (file: File) => {
    try {
      setUploading(true)
      const url = await uploadService.uploadImage(file)
      setLogoUrl(url)
    } catch {
      alert('Upload gagal')
    } finally {
      setUploading(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      title={initialData ? 'Edit Experience' : 'Add Experience'}
      onClose={onClose}
      onSubmit={() =>
        onSubmit({
          company_name: company,
          role,
          location,
          description,
          start_date: startDate,
          end_date: isCurrent ? null : endDate,
          is_current: isCurrent,
          company_logo_url: logoUrl,
        })
      }
    >
      <div className="space-y-4 max-h-[70vh] overflow-y-auto">

        {/* COMPANY LOGO */}
        <div>
          <label className="block text-sm mb-1">Company Logo</label>

          <input
            type="file"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleUpload(file)
            }}
          />

          {uploading && <p className="text-sm">Uploading...</p>}

          {logoUrl && (
            <img
              src={logoUrl}
              className="mt-2 w-16 h-16 object-cover rounded"
            />
          )}
        </div>

        {/* BASIC */}
        <input
          className="w-full border px-3 py-2 rounded"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          className="w-full border px-3 py-2 rounded"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <input
          className="w-full border px-3 py-2 rounded"
          placeholder="Location (Remote / Jakarta)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        {/* DESCRIPTION */}
        <textarea
          className="w-full border px-3 py-2 rounded"
          placeholder="What did you do?"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* DATES */}
        <input
          type="date"
          className="w-full border px-3 py-2 rounded"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />

        {!isCurrent && (
          <input
            type="date"
            className="w-full border px-3 py-2 rounded"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        )}

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isCurrent}
            onChange={(e) => setIsCurrent(e.target.checked)}
          />
          Currently working here
        </label>
      </div>
    </Modal>
  )
}

export default ExperienceModal