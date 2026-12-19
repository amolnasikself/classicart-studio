import { Mail, MapPin, Phone, User } from "lucide-react";

import { BUSINESS } from "@/lib/site";

export function ContactDetails() {
  return (
    <ul className="space-y-5">
      <li className="flex gap-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-red text-primary-foreground">
          <MapPin className="size-5" />
        </span>
        <div>
          <p className="font-bold">Address</p>
          <p className="text-muted-foreground">
            {BUSINESS.addressLines[0]}
            <br />
            {BUSINESS.addressLines[1]}
          </p>
        </div>
      </li>
      <li className="flex gap-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-green text-primary-foreground">
          <Phone className="size-5" />
        </span>
        <div>
          <p className="font-bold">Phone</p>
          <p className="flex flex-wrap gap-x-3 text-muted-foreground">
            {BUSINESS.phones.map((p) => (
              <a key={p.href} href={p.href} className="hover:text-primary">
                {p.label}
              </a>
            ))}
          </p>
        </div>
      </li>
      <li className="flex gap-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-blue text-primary-foreground">
          <Mail className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="font-bold">Email</p>
          <a href={`mailto:${BUSINESS.email}`} className="break-all text-muted-foreground hover:text-primary">
            {BUSINESS.email}
          </a>
        </div>
      </li>
      <li className="flex gap-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-purple text-primary-foreground">
          <User className="size-5" />
        </span>
        <div>
          <p className="font-bold">Contact person</p>
          <p className="text-muted-foreground">{BUSINESS.contactPerson}</p>
        </div>
      </li>
    </ul>
  );
}
