import { useState, useEffect } from "react";
import type { Project } from "../types";
import Modal from "./ui/Modal";
import { uploadService } from "../lib/supabase";


interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: Project | null;
}

const ProjectModal = ({ isOpen, onClose, onSubmit, initialData }: Props) => {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [longDescription, setLongDescription] = useState("");
  const [featured, setFeatured] = useState(false);

  const [githubUrl, setGithubUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const [status, setStatus] = useState("");
  const [orderIndex, setOrderIndex] = useState<number | null>(null);

  const [techStackInput, setTechStackInput] = useState("");
  const [techStack, setTechStack] = useState<string[]>([]);

  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setSlug(initialData.slug || "");
      setDescription(initialData.description || "");
      setLongDescription(initialData.long_description || "");
      setFeatured(initialData.featured || false);

      setGithubUrl(initialData.github_url || "");
      setLiveUrl(initialData.live_url || "");
      setImageUrl(initialData.image_url || "");

      setStatus(initialData.status || "");
      setOrderIndex(initialData.order_index || null);

      setTechStack(initialData.tech_stack || []);
    } else {
      setTitle("");
      setSlug("");
      setDescription("");
      setLongDescription("");
      setFeatured(false);

      setGithubUrl("");
      setLiveUrl("");
      setImageUrl("");

      setStatus("");
      setOrderIndex(null);

      setTechStack([]);
    }
  }, [initialData]);

  const handleAddTech = () => {
    if (!techStackInput) return;
    setTechStack([...techStack, techStackInput]);
    setTechStackInput("");
  };

  const handleRemoveTech = (index: number) => {
    setTechStack(techStack.filter((_, i) => i !== index));
  };

  return (
    <Modal
      isOpen={isOpen}
      title={initialData ? "Edit Project" : "Add Project"}
      onClose={onClose}
      onSubmit={() =>
        onSubmit({
          title,
          slug,
          description,
          long_description: longDescription,
          featured,
          github_url: githubUrl,
          live_url: liveUrl,
          image_url: imageUrl,
          status,
          order_index: orderIndex,
          tech_stack: techStack,
        })
      }>
      <div className="space-y-4 max-h-[70vh] overflow-y-auto">
        {/* BASIC */}
        <input
          className="w-full border px-3 py-2 rounded"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="w-full border px-3 py-2 rounded"
          placeholder="Slug (project-name)"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
        />

        <textarea
          className="w-full border px-3 py-2 rounded"
          placeholder="Short Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <textarea
          className="w-full border px-3 py-2 rounded"
          placeholder="Long Description"
          value={longDescription}
          onChange={(e) => setLongDescription(e.target.value)}
        />

        {/* LINKS */}
        <input
          className="w-full border px-3 py-2 rounded"
          placeholder="GitHub URL"
          value={githubUrl}
          onChange={(e) => setGithubUrl(e.target.value)}
        />

        {/* META */}
        <input
          className="w-full border px-3 py-2 rounded"
          placeholder="Status (ongoing / completed)"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />

        <input
          type="number"
          className="w-full border px-3 py-2 rounded"
          placeholder="Order Index"
          value={orderIndex ?? ""}
          onChange={(e) => setOrderIndex(Number(e.target.value))}
        />

        {/* TECH STACK */}
        <div>
          <div className="flex gap-2">
            <input
              className="flex-1 border px-3 py-2 rounded"
              placeholder="Add tech (React, Go)"
              value={techStackInput}
              onChange={(e) => setTechStackInput(e.target.value)}
            />
            <button
              onClick={handleAddTech}
              className="bg-blue-600 text-white px-3 rounded">
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-2">
            {techStack.map((tech, i) => (
              <span
                key={i}
                className="bg-gray-200 px-2 py-1 rounded text-sm cursor-pointer"
                onClick={() => handleRemoveTech(i)}>
                {tech} ✕
              </span>
            ))}
          </div>
        </div>

        {/* FEATURED */}
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
          />
          Featured
        </label>
      </div>

      {/* IMAGE */}
      <div>
        <label className="block text-sm mb-1">Project Image</label>

        <input
          type="file"
          accept="image/*"
          placeholder="Upload or paste image URL"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;

            try {
              setUploading(true);
              const url = await uploadService.uploadImage(file);
              setImageUrl(url);
            } catch (err) {
              alert("Upload gagal");
            } finally {
              setUploading(false);
            }
          }}
        />

        {uploading && <p className="text-sm text-gray-500">Uploading...</p>}

        {imageUrl && (
          <img
            src={imageUrl}
            alt="preview"
            className="mt-2 w-full h-40 object-cover rounded"
          />
        )}
      </div>
    </Modal>
  );
};

export default ProjectModal;
