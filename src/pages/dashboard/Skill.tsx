import { useEffect, useState } from 'react'
import Layout from '../../components/layouts/Layout'
import Table from '../../components/ui/Table'
import SkillModal from '../../components/SkillModal'
import { useSkillStore } from '../../stores/useSkillStore'
import type { Skill } from '../../types'

const SkillsPage = () => {
  const {
    skills,
    fetchSkills,
    createSkill,
    updateSkill,
    deleteSkill,
    loading,
  } = useSkillStore()

  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<Skill | null>(null)

  useEffect(() => {
    fetchSkills()
  }, [])

  const handleSubmit = async (data: any) => {
    if (selected) {
      await updateSkill(selected.id, data)
    } else {
      await createSkill(data)
    }

    setOpen(false)
    setSelected(null)
  }

  const columns = [
    { key: 'name', title: 'Skill' },
    { key: 'category', title: 'Category' },
    {
      key: 'level',
      title: 'Level',
      render: (s: Skill) => '⭐'.repeat(s.level || 1),
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (s: Skill) => (
        <div className="space-x-2">
          <button
            onClick={() => {
              setSelected(s)
              setOpen(true)
            }}
            className="text-blue-600"
          >
            Edit
          </button>

          <button
            onClick={() => deleteSkill(s.id)}
            className="text-red-600"
          >
            Delete
          </button>
        </div>
      ),
    },
  ]

  return (
    <Layout>
      <div className="flex justify-between mb-4">
        <h2 className="text-lg font-semibold">Skills</h2>

        <button
          onClick={() => {
            setSelected(null)
            setOpen(true)
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Skill
        </button>
      </div>

      <Table data={skills} columns={columns} loading={loading} />

      <SkillModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
        initialData={selected}
      />
    </Layout>
  )
}

export default SkillsPage