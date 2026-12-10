import { localizedPage } from "@/lib/page";

const { Page, generateMetadata } = localizedPage("docs/your-files", "/docs/your-files/", {"docs": true});
export default Page;
export { generateMetadata };
