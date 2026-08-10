import { createLegalPage } from "@/lib/legal-page";

const { Page, generateMetadata } = createLegalPage("privacy", "privacy");

export { generateMetadata };
export default Page;
