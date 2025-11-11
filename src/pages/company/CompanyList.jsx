import { useEffect, useState } from "react";
import { getAllCompanies, deleteCompany, searchCompanies } from "../../services/companyService";
import { useNavigate } from "react-router-dom";

const CompanyList = () => {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const fetchCompanies = async () => {
    try {
      const data = await getAllCompanies();
      setCompanies(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa công ty này?")) return;
    try {
      await deleteCompany(id);
      setCompanies(companies.filter(c => c.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = async () => {
    if (!search.trim()) return fetchCompanies();
    try {
      const data = await searchCompanies(search);
      setCompanies(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Danh sách công ty</h1>
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Tìm kiếm công ty..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded"
        />
        <button onClick={handleSearch} className="bg-blue-500 text-white px-4 rounded">Tìm</button>
        <button onClick={() => navigate("/companies/new")} className="bg-green-500 text-white px-4 rounded">Tạo mới</button>
      </div>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border p-2">Tên</th>
            <th className="border p-2">Chủ sở hữu</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {companies.map(company => (
            <tr key={company.id}>
              <td className="border p-2 cursor-pointer" onClick={() => navigate(`/companies/${company.id}`)}>{company.name}</td>
              <td className="border p-2">{company.owner}</td>
              <td className="border p-2 flex gap-2">
                <button onClick={() => navigate(`/companies/edit/${company.id}`)} className="bg-yellow-500 text-white px-2 rounded">Sửa</button>
                <button onClick={() => handleDelete(company.id)} className="bg-red-500 text-white px-2 rounded">Xóa</button>
              </td>
            </tr>
          ))}
          {companies.length === 0 && <tr><td colSpan={3} className="p-2 text-center">Không có dữ liệu</td></tr>}
        </tbody>
      </table>
    </div>
  );
};

export default CompanyList;
