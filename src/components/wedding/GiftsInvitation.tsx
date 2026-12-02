import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Gift, Sparkles } from "lucide-react";
import { wedding } from "@/lib/wedding";

import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { money } from "@/lib/gifts";
import { wishlistApi } from "@/lib/wishlist-api";

const GiftsInvitation = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [cents, setCents] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function startPayment(event: React.FormEvent) {
    event.preventDefault();
    if (busy || !cents) return;
    setError("");
    setBusy(true);
    try {
      const { checkoutUrl } = await wishlistApi<{ checkoutUrl: string }>("pix-contribution", {
        amount_cents: cents,
        origin: window.location.origin,
      });
      const url = new URL(checkoutUrl);
      if (url.protocol !== "https:") throw new Error("Link de pagamento inválido.");
      window.location.assign(url.href);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Tente novamente.");
      setBusy(false);
    }
  }

  return (
    <section className="py-20 md:py-28 bg-background border-t border-border/60">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-xl mx-auto text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-[calc(0.65rem+2px)] tracking-[0.25em] uppercase text-muted-foreground">
            <Sparkles className="w-3 h-3" strokeWidth={1.5} />
            Um carinho especial
          </span>

          <div className="flex items-center justify-center gap-3 mt-8 mb-5">
            <span className="h-px w-8 bg-border" />
            <Gift className="w-5 h-5 text-rose" strokeWidth={1.25} />
            <span className="h-px w-8 bg-border" />
          </div>

          <h2 className="heading-elegant font-serif text-3xl md:text-4xl">
            Nosso cantinho de presentes
          </h2>

          <p className="text-muted-foreground mt-5 leading-relaxed">
            Ter vocês ao nosso lado nesse dia tão especial já é um presente
            enorme!
          </p>

          <p className="text-muted-foreground mt-4 leading-relaxed">
            Se quiser nos presentear, <strong>nossa preferência é pelo Pix.</strong> Escolha o valor que desejar para nos ajudar a montar nosso novo lar.
          </p>

          <div className="mt-6">
            <Dialog>
              <DialogTrigger asChild><Button>Presenteie por Pix aqui</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Presenteie por Pix</DialogTitle>
                  <DialogDescription>Digite o valor do presente. Na próxima tela, escolha Pix na InfinitePay para concluir.</DialogDescription>
                </DialogHeader>
                <form onSubmit={startPayment} className="space-y-4">
                  <Label htmlFor="gift-pix-value">Valor do presente</Label>
                  <Input id="gift-pix-value" type="text" inputMode="numeric" autoFocus
                    placeholder="R$ 0,00" value={cents ? money(cents) : ""}
                    onChange={event => {
                      const value = Number(event.target.value.replace(/\D/g, ""));
                      if (value <= 2147483647) setCents(value);
                    }} />
                  {error && <p role="alert" className="text-destructive">{error}</p>}
                  <Button className="w-full" type="submit" disabled={!cents || busy}>
                    {busy ? "Abrindo pagamento…" : "Continuar na InfinitePay"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <Link
            to="/presentes"
            className="group inline-flex items-center justify-center gap-3 mt-9 border-b border-foreground/25 pb-1 text-xs md:text-sm tracking-[0.12em] md:tracking-[0.2em] uppercase hover:border-foreground/70"
          >
            Conhecer nosso espaço de presentes
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>

          <p className="text-xs text-muted-foreground/70 mt-6">
            {wedding.partnerOne} & {wedding.partnerTwo} • {wedding.dateShort}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default GiftsInvitation;
