import { createApi } from "./api-helper";

const { list, create, update, remove, getone } = createApi("references");

export { list, create, update, remove, getone }