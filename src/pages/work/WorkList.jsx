import { useEffect, useState } from "react";
import { getAllWorks, deleteWork, searchWorks } from "../../services/workService";
import { useNavigate } from "react-router-dom";

const WorkList = () => {
  const [works, setWorks] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const fetchWorks = async () => {
    try {
      const data = await getAllWorks();
      setWorks(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa công việc này?")) return;
    try {
      await deleteWork(id);
      setWorks(works.filter(w => w.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = async () => {
    if (!search.trim()) return fetchWorks();
    try {
      const data = await searchWorks(search);
      setWorks(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchWorks();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Danh sách công việc</h1>
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Tìm kiếm công việc..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded"
        />
        <button onClick={handleSearch} className="bg-blue-500 text-white px-4 rounded">Tìm</button>
        <button onClick={() => navigate("/works/new")} className="bg-green-500 text-white px-4 rounded">Tạo mới</button>
      </div>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border p-2">Tên công việc</th>
            <th className="border p-2">Người tạo</th>
            <th className="border p-2">Trạng thái</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {works.map(work => (
            <tr key={work.id}>
              <td className="border p-2 cursor-pointer" onClick={() => navigate(`/works/${work.id}`)}>{work.title}</td>
              <td className="border p-2">{work.creator}</td>
              <td className="border p-2">{work.status}</td>
              <td className="border p-2 flex gap-2">
                <button onClick={() => navigate(`/works/edit/${work.id}`)} className="bg-yellow-500 text-white px-2 rounded">Sửa</button>
                <button onClick={() => handleDelete(work.id)} className="bg-red-500 text-white px-2 rounded">Xóa</button>
              </td>
            </tr>
          ))}
          {works.length === 0 && <tr><td colSpan={4} className="p-2 text-center">Không có dữ liệu</td></tr>}
        </tbody>
      </table>
    </div>
  );
};

export default WorkList;
