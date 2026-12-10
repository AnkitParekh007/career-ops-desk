import { localizedPage } from "@/lib/page";

const { Page, generateMetadata } = localizedPage("docs/faq", "/docs/faq/", {"docs": true});
export default Page;
export { generateMetadata };
