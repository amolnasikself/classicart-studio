import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitInquiry } from "@/lib/inquiries.functions";
import { inquirySchema } from "@/lib/inquiry.schema";
import { INQUIRY_OPTIONS } from "@/lib/site";

type Fields = "name" | "phone" | "email" | "product" | "message";
type Errors = Partial<Record<Fields, string>>;

const EMPTY = { name: "", phone: "", email: "", product: "", message: "", trap: "" };

export function InquiryForm({ defaultProduct }: { defaultProduct?: string }) {
  const initialProduct =
    defaultProduct && INQUIRY_OPTIONS.includes(defaultProduct) ? defaultProduct : "";
  const [values, setValues] = useState({ ...EMPTY, product: initialProduct });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const send = useServerFn(submitInquiry);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) {
        setSent(true);
        setValues({ ...EMPTY });
      } else {
        toast.error("We could not send your enquiry. Please try again or call us.");
      }
    },
    onError: () => toast.error("We could not send your enquiry. Please try again or call us."),
  });

  const set = (key: keyof typeof EMPTY) => (value: string) =>
    setValues((v) => ({ ...v, [key]: value }));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = inquirySchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key !== "trap" && !(key in next)) {
          next[key as Fields] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-lg border bg-card p-8 shadow-card">
        <CheckCircle2 className="size-10 text-brand-green" />
        <h3 className="text-2xl font-extrabold">Thank you, your enquiry is sent.</h3>
        <p className="text-muted-foreground">We have received your details and will get in touch with you.</p>
        <Button variant="outline" onClick={() => setSent(false)}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  const err = (k: Fields) =>
    errors[k] ? (
      <p id={`inq-${k}-error`} className="text-sm font-medium text-destructive">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-lg border bg-card p-6 shadow-card md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="inq-name">Your name *</Label>
          <Input
            id="inq-name"
            autoComplete="name"
            maxLength={100}
            value={values.name}
            onChange={(e) => set("name")(e.target.value)}
            aria-invalid={Boolean(errors.name)}
          />
          {err("name")}
        </div>
        <div className="space-y-2">
          <Label htmlFor="inq-phone">Phone number *</Label>
          <Input
            id="inq-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            value={values.phone}
            onChange={(e) => set("phone")(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
          />
          {err("phone")}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="inq-email">Email (optional)</Label>
          <Input
            id="inq-email"
            type="email"
            autoComplete="email"
            maxLength={255}
            value={values.email}
            onChange={(e) => set("email")(e.target.value)}
            aria-invalid={Boolean(errors.email)}
          />
          {err("email")}
        </div>
        <div className="space-y-2">
          <Label htmlFor="inq-product">Interested in *</Label>
          <Select value={values.product} onValueChange={set("product")}>
            <SelectTrigger id="inq-product" className="w-full" aria-invalid={Boolean(errors.product)}>
              <SelectValue placeholder="Choose a product" />
            </SelectTrigger>
            <SelectContent>
              {INQUIRY_OPTIONS.map((o) => (
                <SelectItem key={o} value={o}>
                  {o}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {err("product")}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="inq-message">Your requirement</Label>
        <Textarea
          id="inq-message"
          rows={4}
          maxLength={1000}
          placeholder="Size, place, quantity or anything else we should know"
          value={values.message}
          onChange={(e) => set("message")(e.target.value)}
          aria-invalid={Boolean(errors.message)}
        />
        {err("message")}
      </div>

      {/* Hidden from people; bots tend to fill it. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="inq-website">Website</label>
        <input
          id="inq-website"
          tabIndex={-1}
          autoComplete="off"
          value={values.trap}
          onChange={(e) => set("trap")(e.target.value)}
        />
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={mutation.isPending}>
        <Send /> {mutation.isPending ? "Sending..." : "Send Enquiry"}
      </Button>
    </form>
  );
}
