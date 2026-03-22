import { useEffect, useState } from "react";
import { useProfileStore } from "../../stores/useProfileStore";
import Layout from "../../components/layouts/Layout";
import { uploadService } from "../../lib/supabase";

const ProfilePage = () => {
  const { profile, fetchProfile, updateProfile, loading } = useProfileStore();

  const [form, setForm] = useState({
    name: "",
    title: "",
    bio: "",
    email: "",
    github_url: "",
    linkedin_url: "",
    location: "",
    phone: "",
    resume_url: "",
    avatar_url: "",
    cover_url: "",
  });

  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || "",
        title: profile.title || "",
        bio: profile.bio || "",
        email: profile.email || "",
        github_url: profile.github_url || "",
        linkedin_url: profile.linkedin_url || "",
        location: profile.location || "",
        phone: profile.phone || "",
        resume_url: profile.resume_url || "",
        avatar_url: profile.avatar_url || "",
        cover_url: profile.cover_url || "",
      });
    }
  }, [profile]);

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleUpload = async (file: File, key: "avatar_url" | "cover_url") => {
    try {
      setUploading(true);
      const url = await uploadService.uploadImage(file);
      handleChange(key, url);
    } catch {
      alert("Upload gagal");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async () => {
    await updateProfile(form);
    alert("Profile updated!");
  };

  return (
    <Layout>
      <h2 className="text-lg font-semibold mb-6">Profile</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="space-y-8">
          {/* COVER */}
          <div>
            <label className="block mb-2 font-medium">Cover Image</label>

            <input
              type="file"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleUpload(file, "cover_url");
              }}
            />

            {form.cover_url && (
              <img
                src={form.cover_url}
                className="mt-2 w-full h-40 object-cover rounded"
              />
            )}
          </div>

          {/* AVATAR */}
          <div>
            <label className="block mb-2 font-medium">Avatar</label>

            <input
              type="file"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleUpload(file, "avatar_url");
              }}
            />

            {form.avatar_url && (
              <img
                src={form.avatar_url}
                className="mt-2 w-24 h-24 rounded-full object-cover"
              />
            )}
          </div>

          {/* BASIC INFO */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400">Name</label>
              <input
                className="w-full mt-1 px-3 py-2 rounded bg-white/5 border border-black/10 focus:border-black/30 outline-none"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Title</label>
              <input
                className="w-full mt-1 px-3 py-2 rounded bg-white/5 border border-black/10 focus:border-black/30 outline-none"
                value={form.title}
                onChange={(e) => handleChange("title", e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Email</label>
              <input
                className="w-full mt-1 px-3 py-2 rounded bg-white/5 border border-black/10 focus:border-black/30 outline-none"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Phone</label>
              <input
                className="w-full mt-1 px-3 py-2 rounded bg-white/5 border border-black/10 focus:border-black/30 outline-none"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-gray-400">Location</label>
              <input
                className="w-full mt-1 px-3 py-2 rounded bg-white/5 border border-black/10 focus:border-black/30 outline-none"
                value={form.location}
                onChange={(e) => handleChange("location", e.target.value)}
              />
            </div>
          </div>

          {/* BIO */}
          <div>
            <label className="text-sm text-gray-400">Bio</label>
            <textarea
              className="w-full mt-1 px-3 py-2 rounded bg-white/5 border border-black/10 focus:border-black/30 outline-none"
              rows={4}
              value={form.bio}
              onChange={(e) => handleChange("bio", e.target.value)}
            />
          </div>

          {/* LINKS */}

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400">GitHub</label>
              <input
                className="w-full mt-1 px-3 py-2 rounded bg-white/5 border border-black/10 focus:border-black/30 outline-none"
                value={form.github_url}
                onChange={(e) =>
                  handleChange("github_url", e.target.value)
                }
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">LinkedIn</label>
              <input
                className="w-full mt-1 px-3 py-2 rounded bg-white/5 border border-black/10 focus:border-black/30 outline-none"
                value={form.linkedin_url}
                onChange={(e) =>
                  handleChange("linkedin_url", e.target.value)
                }
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-gray-400">Resume</label>
              <input
                className="w-full mt-1 px-3 py-2 rounded bg-white/5 border border-black/10 focus:border-black/30 outline-none"
                value={form.resume_url}
                onChange={(e) =>
                  handleChange("resume_url", e.target.value)
                }
              />
            </div>
          </div>
        </div>
      )}

      {/* ACTION */}
      <div className="mt-6">
        <button
          onClick={handleSubmit}
          disabled={uploading}
          className="bg-blue-600 text-white px-6 py-2 rounded">
          {uploading ? "Uploading..." : "Save Changes"}
        </button>
      </div>
    </Layout>
  );
};

export default ProfilePage;
