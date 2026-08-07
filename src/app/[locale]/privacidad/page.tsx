import { createLegalPage } from "@/lib/legal-page";

const { Page, generateMetadata } = createLegalPage("privacy");

export { generateMetadata };
export default Page;
