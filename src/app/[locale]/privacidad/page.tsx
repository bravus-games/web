import { createLegalPage } from "@/lib/legal-page";

const { Page, generateMetadata } = createLegalPage("privacy", "privacidad");

export { generateMetadata };
export default Page;
