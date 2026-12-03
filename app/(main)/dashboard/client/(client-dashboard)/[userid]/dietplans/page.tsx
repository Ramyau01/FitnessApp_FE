"use client";
import { useParams } from "next/navigation";
const Page = () => {
  const params = useParams();
  return <div>hello from diet page - {params.userid}</div>;
};
export default Page;
