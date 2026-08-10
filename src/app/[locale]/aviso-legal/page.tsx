import { createLegalPage } from "@/lib/legal-page";

const { Page, generateMetadata } = createLegalPage("legalNotice", "aviso-legal");

export { generateMetadata };
export default Page;
