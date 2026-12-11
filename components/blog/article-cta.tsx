import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactUrl, serviceUrl } from "@/lib/site";

export function ArticleCta({ closing }: { closing: string }) {
  return (
    <div className="article-cta">
      <p><strong>{closing}</strong></p>
      {(contactUrl || serviceUrl) && (
        <div className="cta-links">
          {contactUrl && (
            <Button asChild>
              <a href={contactUrl}>
                Discuss your simulator instructor training needs
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </Button>
          )}
          {serviceUrl && <a className="secondary-cta" href={serviceUrl}>Explore Simulator Training Support <ArrowUpRight size={17} aria-hidden="true" /></a>}
        </div>
      )}
    </div>
  );
}
