import { createLegacyLegalPage } from "@/lib/legacy-legal-page";

const { Page, generateMetadata } = createLegacyLegalPage("cookies");

export { generateMetadata };
export default Page;
