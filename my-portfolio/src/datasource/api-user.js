import { createApi, request } from "./api-helper";

const { list, create, update, remove, getone } = createApi("users");

// Authenticate an user
const signin = (cred) => request("POST", "/api/auth/signin", cred);

export { list, create, update, remove, getone, signin }
