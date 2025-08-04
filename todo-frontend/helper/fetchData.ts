import axios from "axios";

const BASE_URL = "http://localhost:4000/api/todo";

export default async function fetchData({
  route,
  method = "GET",
  body,
}: {
  route: string;
  method?: "GET" | "POST" | "PUT";
  body?: any;
}) {
  const res = await axios(`${BASE_URL}/${route}`, {
    method,
    data: body,
  });

  return res.data;
}
