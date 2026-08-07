import { createLegalPage } from "@/lib/legal-page";

const { Page, generateMetadata } = createLegalPage("support");

export { generateMetadata };
export default Page;
