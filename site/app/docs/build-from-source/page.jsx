import { localizedPage } from "@/lib/page";

const { Page, generateMetadata } = localizedPage("docs/build-from-source", "/docs/build-from-source/", {"docs": true});
export default Page;
export { generateMetadata };
