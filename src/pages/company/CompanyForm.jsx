import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createCompany, updateCompany, getCompany } from "../../services/companyService";

const CompanyForm = () => {
  const { id } = useParams(); // Nếu edit sẽ có id
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (id) {
      getCompany(id).then(data => {
        setName(data.name);
        setDescription(data.description || "");
      }).catch(console.error);
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await updateCompany(id, { name, description });
      } else {
        await createCompany({ name, description });
      }
      navigate("/companies");
    } catch (err) {
      console.error(err);
      alert("Có lỗi xảy ra!");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">{id ? "Chỉnh sửa công ty" : "Tạo công ty mới"}</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
        <input
          type="text"
          placeholder="Tên công ty"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="border p-2 rounded"
        />
        <textarea
          placeholder="Mô tả"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 rounded"
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          {id ? "Cập nhật" : "Tạo mới"}
        </button>
      </form>
    </div>
  );
};

export default CompanyForm;
