import { createApi } from "./api-helper";

const { list, create, update, remove, getone } = createApi("projects");

export { list, create, update, remove, getone }
