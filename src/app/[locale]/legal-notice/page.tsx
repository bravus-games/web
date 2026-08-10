import { createLegalPage } from "@/lib/legal-page";

const { Page, generateMetadata } = createLegalPage("legalNotice", "legal-notice");

export { generateMetadata };
export default Page;
