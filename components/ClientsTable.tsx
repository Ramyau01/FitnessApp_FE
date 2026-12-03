import EmptyState from "@/components/EmptyState";
import { APIError } from "@/lib/api/fastapi_client";
import ClientTableUI from "./ClientTableUI";
import { trainerAPI } from "@/lib/api/trainers";
import { auth } from "@clerk/nextjs/server";
import { ApiError } from "next/dist/server/api-utils";
const ClientsTable = async ({
  query,
  currentPage,
  trainer_user_id,
}: {
  query: string;
  currentPage: number;
  trainer_user_id: string;
}) => {
  const { getToken } = await auth();
  const token = await getToken();
  const paginated_clients = await trainerAPI.fetchPaginatedClients(
    trainer_user_id,
    currentPage,
    token,
    query
  );

  if (paginated_clients.items.length === 0) {
    return (
      <EmptyState>
        <p>There are no records for client {query}</p>
      </EmptyState>
    );
  }
  return (
    <ClientTableUI
      clientDetails={paginated_clients.items}
      totalPages={paginated_clients.total_pages}
    ></ClientTableUI>
  );
};

export default ClientsTable;
