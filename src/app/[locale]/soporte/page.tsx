import { createLegalPage } from "@/lib/legal-page";

const { Page, generateMetadata } = createLegalPage("support", "soporte");

export { generateMetadata };
export default Page;
