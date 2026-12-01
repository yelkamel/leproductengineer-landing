/**
 * L'offre affichée sur la landing et la plateforme. Le prix facturé fait foi dans Stripe
 * (functions/src/offer.ts, lookup_key `lpe_formation_launch`) : changer l'un, c'est changer
 * l'autre.
 */
export const offer = {
  price: "79,99 €",
  priceNote: "Prix de lancement",
  terms: "Paiement unique, accès à vie, sans abonnement.",
} as const;
