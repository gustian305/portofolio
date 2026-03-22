import { useEffect, useState } from 'react'
import Layout from '../../components/layouts/Layout'
import Table from '../../components/ui/Table'
import ExperienceModal from '../../components/ExperienceModal'
import { useExperienceStore } from '../../stores/useExperienceStore'
import type { Experience } from '../../types'

const ExperiencesPage = () => {
  const {
    experiences,
    fetchExperiences,
    createExperience,
    updateExperience,
    deleteExperience,
    loading,
  } = useExperienceStore()

  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<Experience | null>(null)

  useEffect(() => {
    fetchExperiences()
  }, [])

  const handleSubmit = async (data: any) => {
    if (selected) {
      await updateExperience(selected.id, data)
    } else {
      await createExperience(data)
    }

    setOpen(false)
    setSelected(null)
  }

  const columns = [
    { key: 'company_name', title: 'Company' },
    { key: 'role', title: 'Role' },
    {
      key: 'period',
      title: 'Period',
      render: (e: Experience) =>
        `${e.start_date || '-'} → ${
          e.is_current ? 'Now' : e.end_date || '-'
        }`,
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (e: Experience) => (
        <div className="space-x-2">
          <button
            onClick={() => {
              setSelected(e)
              setOpen(true)
            }}
            className="text-blue-600"
          >
            Edit
          </button>

          <button
            onClick={() => deleteExperience(e.id)}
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
        <h2 className="text-lg font-semibold">Experiences</h2>

        <button
          onClick={() => {
            setSelected(null)
            setOpen(true)
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Experience
        </button>
      </div>

      <Table data={experiences} columns={columns} loading={loading} />

      <ExperienceModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
        initialData={selected}
      />
    </Layout>
  )
}

export default ExperiencesPage