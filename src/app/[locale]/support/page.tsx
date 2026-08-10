import { createLegalPage } from "@/lib/legal-page";

const { Page, generateMetadata } = createLegalPage("support", "support");

export { generateMetadata };
export default Page;
