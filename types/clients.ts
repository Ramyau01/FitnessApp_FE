//array of clients

export type BasicClient = {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  phone?: string;
  email?: string;
  image: string;
};

export type ClientsResponse = {
  users: BasicClient[];
};
//single client data
export type SingleClient = {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  phone?: string;
  email?: string;
  image: string;
  height?: number;
  weight?: number;
  gender?: string;
};

export type ProfileCardProps = {
  profileData: SingleClient;
  title?: string;
};
