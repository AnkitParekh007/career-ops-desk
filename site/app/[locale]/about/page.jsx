import { localizedPage } from "@/lib/page";

const { Page, generateMetadata } = localizedPage("about", "/about/");
export default Page;
export { generateMetadata };
