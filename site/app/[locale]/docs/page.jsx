import { localizedPage } from "@/lib/page";

const { Page, generateMetadata } = localizedPage("docs/index", "/docs/", {"docs": true});
export default Page;
export { generateMetadata };
