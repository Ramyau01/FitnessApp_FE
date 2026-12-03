import { BasicClient, ClientsResponse } from "@/types/clients";
import { log } from "console";

const url = "https://dummyjson.com/users/?limit=0";
const delay_url = "https://dummyjson.com/users/??delay=6000";

// export async function fetchClients() {
//   const res = await fetch(
//     url,
//     { cache: "no-store" } // ensures fresh data
//   );

//   const data = await res.json();
//   return data;
// }

export async function fetchClient(id: number) {
  const res = await fetch(
    `https: dummyjson.com/users/${id}`,
    { cache: "no-store" } // ensures fresh data
  );

  const data = await res.json();
  console.log(data);
  return data;
}

const ITEMS_PER_PAGE = 6;
export async function fetchFilteredClients(query: string, currentPage: number) {
  const skip = (currentPage - 1) * ITEMS_PER_PAGE;
  const res = await fetch(
    url,
    // `https://dummyjson.com/users/?limit=${ITEMS_PER_PAGE}&skip=${skip}`,
    { cache: "no-store" } // ensures fresh data
  );

  const data: ClientsResponse = await res.json();

  const filteredUsers = data.users.filter((user) =>
    user.firstName.toLowerCase().includes(query.toLowerCase())
  );
  console.log("total filtered users ", filteredUsers.length);
  // ✅ Apply pagination AFTER filtering
  const paginatedUsers = filteredUsers.slice(skip, skip + ITEMS_PER_PAGE);
  return paginatedUsers;
}

export async function fetchClientPages(query: string) {
  const res = await fetch(
    url,
    // `https://dummyjson.com/users/?limit=${ITEMS_PER_PAGE}&skip=${skip}`,
    { cache: "no-store" } // ensures fresh data
  );

  const data: ClientsResponse = await res.json();
  const filteredUsers = data.users.filter((user) =>
    user.firstName.toLowerCase().includes(query.toLowerCase())
  );
  console.log("total filtered users ", filteredUsers.length);
  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
  console.log("total pages ", totalPages);
  return totalPages;
}
export async function getUsersTestLoading() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const res = await fetch(
    url,
    { cache: "no-store" } // ensures fresh data
  );

  const data = await res.json();
  return data;
}

// With ORM (like SQLAlchemy):
// db.query(User).offset(skip).limit(limit).all();

// https://dummyjson.com/users/1

export async function getSingleUserDetails(param: number) {
  const res = await fetch(
    `https://dummyjson.com/users/${param}`,
    { cache: "no-store" } // ensures fresh data
  );
  if (!res.ok) {
    throw new Error("User Profile Data could not be fetched");
  }
  const data = await res.json();
  // console.log(data);
  return data;
}
