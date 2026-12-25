import { notFound } from "next/navigation";
import getProperty from "@/api_calls/getproperty";
import getUserData from "@/api_calls/getUserData";
import RecordEditForm from "@/components/admin/recordEditForm";

export default async function AdminRecordEditPage({ params }) {
  const { kind, id } = await params;
  let record;
  if (kind === "property") {
    const result = await getProperty();
    record = result.data.find(item => item._id === id);
  } else if (kind === "agent" || kind === "owner") {
    const result = await getUserData();
    const users = kind === "agent" ? result.Agent : result.Property_Owner;
    record = users.find(item => item._id === id);
  } else {
    notFound();
  }
  if (!record) notFound();
  return <RecordEditForm record={record} kind={kind} />;
}
