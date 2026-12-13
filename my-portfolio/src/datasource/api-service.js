import { createApi } from "./api-helper";

const { list, create, update, remove, getone } = createApi("services");

export { list, create, update, remove, getone }
