import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCompany } from "../../services/companyService";

const CompanyDetail = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);

  useEffect(() => {
    getCompany(id).then(setCompany).catch(console.error);
  }, [id]);

  if (!company) return <p>Đang tải dữ liệu...</p>;

  return (
    <div className="p-4 max-w-lg">
      <h1 className="text-2xl font-bold mb-4">{company.name}</h1>
      <p className="mb-2"><strong>Chủ sở hữu:</strong> {company.owner}</p>
      <p className="mb-2"><strong>Mô tả:</strong> {company.description || "Không có mô tả"}</p>
    </div>
  );
};

export default CompanyDetail;
