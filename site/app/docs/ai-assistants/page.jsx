import { localizedPage } from "@/lib/page";

const { Page, generateMetadata } = localizedPage("docs/ai-assistants", "/docs/ai-assistants/", {"docs": true});
export default Page;
export { generateMetadata };
