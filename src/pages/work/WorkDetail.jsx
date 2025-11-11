import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getWork } from "../../services/workService";

const WorkDetail = () => {
  const { id } = useParams();
  const [work, setWork] = useState(null);

  useEffect(() => {
    getWork(id).then(setWork).catch(console.error);
  }, [id]);

  if (!work) return <p>Đang tải dữ liệu...</p>;

  return (
    <div className="p-4 max-w-lg">
      <h1 className="text-2xl font-bold mb-4">{work.title}</h1>
      <p className="mb-2"><strong>Người tạo:</strong> {work.creator}</p>
      <p className="mb-2"><strong>Trạng thái:</strong> {work.status}</p>
      <p className="mb-2"><strong>Mô tả:</strong> {work.description || "Không có mô tả"}</p>
    </div>
  );
};

export default WorkDetail;
