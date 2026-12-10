import { localizedPage } from "@/lib/page";

const { Page, generateMetadata } = localizedPage("docs/setup-wizard", "/docs/setup-wizard/", {"docs": true});
export default Page;
export { generateMetadata };
