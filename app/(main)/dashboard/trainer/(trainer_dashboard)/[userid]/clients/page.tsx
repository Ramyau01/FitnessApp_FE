import ClientsTable from "@/components/ClientsTable";
// import { fetchClientPages } from "@/lib/api/clients";
// import Pagination from "@/components/ui/pagination";
import Search from "@/components/ui/search";
import { ClientsTableSkeleton } from "@/components/ui/skeletons";
import { Suspense } from "react";
type Props = {
  params: Promise<{
    userid: string;
  }>;
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
};

const ClientsPage = async ({ params, searchParams }: Props) => {
  // const searchParams = await props.searchParams;
  const { page, query = "" } = (await searchParams) ?? {};
  const { userid } = await params;
  // const query = search_query || "";
  const currentPage = Number(page) || 1;
  console.log("ClientsPage : searchParams=>", await searchParams);
  console.log("ClientsPage : search_query=>", query);

  console.log("ClientsPage : trainer id=>", userid);
  // const totalPages = await fetchClientPages(query);

  return (
    <div className="flex flex-col w-full">
      <Search placeholder="Search clients..." />
      <Suspense key={query + currentPage} fallback={<ClientsTableSkeleton />}>
        <ClientsTable
          query={query}
          currentPage={currentPage}
          trainer_user_id={userid}
        ></ClientsTable>
      </Suspense>
    </div>
  );
};
export default ClientsPage;

//trainer clicks clients link -
// the page opens - when page opens query to see if he has clients - if yes -table to query
// if no - display a dummy record
//  the page shows clients if trainer has which the trainer can search
