import { useState, useEffect } from 'react'
import Modal from './ui/Modal'
import type { Skill } from '../types'

interface Props {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  initialData?: Skill | null
}

const SkillModal = ({ isOpen, onClose, onSubmit, initialData }: Props) => {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [level, setLevel] = useState(1)

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '')
      setCategory(initialData.category || '')
      setLevel(initialData.level || 1)
    } else {
      setName('')
      setCategory('')
      setLevel(1)
    }
  }, [initialData])

  return (
    <Modal
      isOpen={isOpen}
      title={initialData ? 'Edit Skill' : 'Add Skill'}
      onClose={onClose}
      onSubmit={() => onSubmit({ name, category, level })}
    >
      <div className="space-y-3">
        <label htmlFor="name">Skill Name</label>
        <input
          className="w-full border px-3 py-2 rounded"
          placeholder="Skill name (React, Go, dll)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label htmlFor="category">Category</label>
        <input
          className="w-full border px-3 py-2 rounded"
          placeholder="Category (frontend, backend, dll)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <label htmlFor="level">Level</label>
        <input
          type="number"
          min={1}
          max={5}
          className="w-full border px-3 py-2 rounded"
          value={level}
          onChange={(e) => setLevel(Number(e.target.value))}
        />
      </div>
    </Modal>
  )
}

export default SkillModal