import { localizedPage } from "@/lib/page";

const { Page, generateMetadata } = localizedPage("docs/pdfs", "/docs/pdfs/", {"docs": true});
export default Page;
export { generateMetadata };
