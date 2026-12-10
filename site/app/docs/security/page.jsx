import { localizedPage } from "@/lib/page";

const { Page, generateMetadata } = localizedPage("docs/security", "/docs/security/", {"docs": true});
export default Page;
export { generateMetadata };
