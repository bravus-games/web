import { createLegalPage } from "@/lib/legal-page";

const { Page, generateMetadata } = createLegalPage("terms");

export { generateMetadata };
export default Page;
