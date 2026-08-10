import { createLegacyLegalPage } from "@/lib/legacy-legal-page";

const { Page, generateMetadata } = createLegacyLegalPage("terms");

export { generateMetadata };
export default Page;
