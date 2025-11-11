import { useEffect, useState } from "react";
import { updateUser } from "../../services/accountService";

const Profile = () => {
  const [user, setUser] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const username = localStorage.getItem("username");
        const res = await fetch(`/api/account/search?keyword=${username}`);
        const data = await res.json();
        if (data.length > 0) setUser(data[0]);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateUser(user.id, { name: user.name, email: user.email });
      alert("Cập nhật thông tin thành công!");
    } catch (err) {
      console.error(err);
      alert("Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-md">
      <h1 className="text-xl font-bold mb-4">Thông tin cá nhân</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label>
          Họ tên
          <input
            type="text"
            className="border p-2 rounded w-full"
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
          />
        </label>
        <label>
          Email
          <input
            type="email"
            className="border p-2 rounded w-full"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
        </label>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? "Đang cập nhật..." : "Cập nhật"}
        </button>
      </form>
    </div>
  );
};

export default Profile;
