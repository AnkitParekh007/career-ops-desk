import { localizedPage } from "@/lib/page";

const { Page, generateMetadata } = localizedPage("docs/architecture", "/docs/architecture/", {"docs": true});
export default Page;
export { generateMetadata };
