import { localizedPage } from "@/lib/page";

const { Page, generateMetadata } = localizedPage("docs/troubleshooting", "/docs/troubleshooting/", {"docs": true});
export default Page;
export { generateMetadata };
