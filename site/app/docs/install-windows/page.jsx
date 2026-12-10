import { localizedPage } from "@/lib/page";

const { Page, generateMetadata } = localizedPage("docs/install-windows", "/docs/install-windows/", {"docs": true});
export default Page;
export { generateMetadata };
