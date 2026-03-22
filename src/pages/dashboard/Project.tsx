import { useEffect, useState } from "react";
import { useProjectStore } from "../../stores/useProjectStore";
import ProjectModal from "../../components/ProjectModal";
import type { Project as ProjectType } from "../../types";
import Table from "../../components/ui/Table";
import Layout from "../../components/layouts/Layout";

const Project = () => {
  const {
    projects,
    fetchProjects,
    deleteProject,
    createProject,
    updateProject,
    loading,
  } = useProjectStore();

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<ProjectType | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleSubmit = async (data: any) => {
    if (selected) {
      await updateProject(selected.id, data);
    } else {
      await createProject(data);
    }

    setOpen(false);
    setSelected(null);
  };

  const columns = [
    { key: "title", title: "Title" },
    {
      key: "status",
      title: "Status",
      render: (p: ProjectType) => (
        <span className="bg-gray-200 px-2 py-1 rounded text-sm">
          {p.status || "N/A"}
        </span>
      ),
    },
    {
      key: "featured",
      title: "Featured",
      render: (p: ProjectType) => (p.featured ? "⭐ Yes" : "No"),
    },
    {
      key: "actions",
      title: "Actions",
      render: (p: ProjectType) => (
        <div className="text-right space-x-2">
          <button
            onClick={() => {
              setSelected(p);
              setOpen(true);
            }}
            className="text-blue-600">
            Edit
          </button>

          <button onClick={() => deleteProject(p.id)} className="text-red-600">
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <Layout>
      {/* HEADER CONTENT */}
      <div className="flex justify-between mb-4">
        <h2 className="text-lg font-semibold">Projects</h2>

        <button
          onClick={() => {
            setSelected(null);
            setOpen(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded">
          + Add
        </button>
      </div>

      {/* TABLE */}
      <Table data={projects} columns={columns} loading={loading} />

      {/* MODAL */}
      <ProjectModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
        initialData={selected}
      />
    </Layout>
  );
};

export default Project;
