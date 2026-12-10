import { localizedPage } from "@/lib/page";

const { Page, generateMetadata } = localizedPage("docs/install-macos", "/docs/install-macos/", {"docs": true});
export default Page;
export { generateMetadata };
