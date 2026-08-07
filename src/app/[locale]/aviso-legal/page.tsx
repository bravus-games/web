import { createLegalPage } from "@/lib/legal-page";

const { Page, generateMetadata } = createLegalPage("legalNotice");

export { generateMetadata };
export default Page;
