import { giftCardUrl } from "@/lib/links"

export function GiftCardSection() {
  return (
    <section id="gift-cards" className="bg-card py-16 px-4">
      <div className="container mx-auto text-center max-w-2xl">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
          Treat someone to Sun&apos;s
        </h2>
        <p className="text-foreground text-lg mb-8">
          Give a gift card for any of Sun&apos;s services, sent by text or email in minutes.
        </p>
        <a
          href={giftCardUrl}
          target="_blank"
          rel="noopener"
          className="inline-block px-8 py-4 bg-[#B8922E] text-white rounded-full font-bold uppercase text-sm tracking-wide hover:bg-[#9E7924] transition-all hover:scale-105"
        >
          Buy a Gift Card
        </a>
      </div>
    </section>
  )
}
